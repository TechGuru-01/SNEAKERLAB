import { useState, useEffect, useRef } from "react";
import { useGoogleLogin } from "@react-oauth/google";

export default function SocialLogin({
  setActivePage,
  redirectTarget,
  setRedirectTarget,
  children,
}) {
  const [isLoading, setIsLoading] = useState(false);

  // ✅ Gagamit ng useRef para hindi mawala ang data ng user habang nag-uusap ang React at Google/Facebook
  const profileDataRef = useRef({});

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

    if (typeof setActivePage === "function") {
      setActivePage(redirectTarget || "home");
    } else {
      window.location.href = "/";
    }

    if (typeof setRedirectTarget === "function") {
      setRedirectTarget(null);
    }
  };

  const triggerGoogleLoginInstance = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setIsLoading(true);
      const customProfileData = profileDataRef.current || {};

      try {
        const response = await fetch(
          "http://localhost:5000/api/auth/social-login",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              auth_provider: "google",
              token: tokenResponse.access_token,
              ...customProfileData,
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
        console.error("=== SYSTEM HANDSHAKE NETWORK ERROR ===");
        console.error("The browser rejected connection to port 5000:", error);
        console.error("======================================");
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

  const loginWithGoogle = (profileData) => {
    profileDataRef.current = profileData;
    triggerGoogleLoginInstance();
  };

  const handleFacebookLogin = (profileData) => {
    if (!window.FB) {
      alert(
        "Facebook script modules are currently mounting. Re-trigger in a moment.",
      );
      return;
    }

    setIsLoading(true);
    window.FB.login(
      (response) => {
        if (response.authResponse) {
          const accessToken = response.authResponse.accessToken;

          // 💡 SAFETY MEASURE PANG-PHONE NUMBER:
          // Bago ihagis sa backend, hihingin muna natin ang detalye ng profile sa client-side ng Facebook
          window.FB.api(
            "/me",
            { fields: "id,name,first_name,last_name,email" },
            function (userInfo) {
              // Kung phone number ang ginamit (walang email), gumawa ng generated identifier gamit ang FB ID
              const secureEmail = userInfo.email
                ? userInfo.email
                : `${userInfo.id}@facebook.fallback.com`;

              // I-bundle ang data kasama ang mga optional properties na galing sa parent component execution
              const enrichedProfileData = {
                ...profileData,
                email: secureEmail,
                first_name: userInfo.first_name || userInfo.name || "Facebook",
                last_name: userInfo.last_name || "User",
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
            ...profileData, // Dito papasok ang ligtas na binuong payload natin
          }),
        },
      );

      const data = await response.json();
      if (response.ok) handleAuthSuccess(data);
      else alert(`Error: ${data.error}`);
    } catch (error) {
      console.error("Facebook pipeline connection crash:", error);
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
