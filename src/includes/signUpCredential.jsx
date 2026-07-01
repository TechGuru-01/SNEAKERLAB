const AUTH_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const registerUser = async (formData) => {
  try {
    const response = await fetch(
      `${AUTH_BASE_URL}/register-user`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: loginEmail.trim(),
          name: loginName.trim(),
        }),
      },
    );
  } catch (error) {
    console.error(error);
    onTriggerNotification("Server error. Please try again later.");
  }
};
