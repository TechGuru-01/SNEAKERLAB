import { useState, useEffect } from "react";
import { useGoogleLogin } from "@react-oauth/google";

export default function SocialLogin({ onAuthSuccess, children }) {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!document.getElementById("facebook-jssdk")) {
      const js = document.createElement("script");
      js.id = "facebook-jssdk";
      js.src = "https://connect.facebook.net/en_US/sdk.js";
      js.async = true;
      js.defer = true;
      document.body.appendChild(js);
    }

    window.fbAsyncInit = () => {
      if (window.FB) {
        window.FB.init({
          appId: "1771130377214010",
          cookie: true,
          xfbml: true,
          version: "v18.0",
        });
      }
    };
  }, []);

  const handleAuthSuccess = (data) => {
    const userRole = (data.role || data.user?.role || "user").toLowerCase();
    const userToken = data.token;

    if (!userToken) {
      alert(
        "Authentication payload error: Backend failed to provide an ID token reference.",
      );
      return;
    }

    localStorage.setItem("token", userToken);
    localStorage.setItem("userRole", userRole);

    if (typeof onAuthSuccess === "function") {
      onAuthSuccess(data);
    }
  };

  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setIsLoading(true);
      try {
        const googleUserRes = await fetch(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
          },
        );
        const googleUser = await googleUserRes.json();

        const response = await fetch(
          "http://localhost:5000/api/auth/social-login",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              auth_provider: "google",
              token: tokenResponse.access_token,
              email: googleUser.email,
              name: googleUser.name,
            }),
          },
        );

        const data = await response.json();
        if (response.ok) {
          handleAuthSuccess(data);
        } else {
          alert(`Error: ${data.error || "Something went wrong"}`);
        }
      } catch (error) {
        console.error(error);
        alert("Server error connecting to authentication pipeline port.");
      } finally {
        setIsLoading(false);
      }
    },
    onError: () => {
      alert("Google Authentication execution failed.");
      setIsLoading(false);
    },
  });

  // ✅ FIXED: Standardized to safely accept an event or empty profile reference
  const handleFacebookLogin = (profileData) => {
    if (!window.FB) {
      alert(
        "Facebook script modules are currently mounting. Re-trigger in a moment.",
      );
      return;
    }

    // If profileData is a React Event object or missing, treat it as an empty object safely
    const dataClean =
      (profileData && profileData.nativeEvent) || !profileData
        ? {}
        : profileData;

    setIsLoading(true);
    window.FB.login(
      (response) => {
        if (response.authResponse) {
          const accessToken = response.authResponse.accessToken;

          window.FB.api(
            "/me",
            { fields: "id,name,first_name,last_name,email" },
            function (userInfo) {
              const secureEmail = userInfo.email
                ? userInfo.email
                : `${userInfo.id}@facebook.fallback.com`;

              // ✅ FIXED: Added optional chaining fallback (?.) so it never crashes
              const enrichedProfileData = {
                shoeSize: dataClean?.shoeSize || "",
                phone: dataClean?.phone || "",
                address: dataClean?.address || "",
                email: secureEmail,
                name:
                  userInfo.name ||
                  `${userInfo.first_name} ${userInfo.last_name}`,
                provider_id: userInfo.id,
              };

              sendFacebookTokenToBackend(accessToken, enrichedProfileData);
            },
          );
        } else {
          alert("Facebook authentication flow terminated by user.");
          setIsLoading(false);
        }
      },
      { scope: "public_profile,email" },
    );
  };

  const sendFacebookTokenToBackend = async (token, profileData) => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/social-login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            auth_provider: "facebook",
            token: token,
            ...profileData,
          }),
        },
      );

      const data = await response.json();
      if (response.ok) {
        handleAuthSuccess(data);
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error(error);
      alert("Server response interface failure.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {typeof children === "function"
        ? children({ loginWithGoogle, handleFacebookLogin, isLoading })
        : children}
    </>
  );
}
