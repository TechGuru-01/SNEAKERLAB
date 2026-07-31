const BACK_END_URL = import.meta.env.VITE_API_BASE_URL;

export const loginUser = async (formData) => {
  const { username, first_name, last_name, password } = formData || {};

  let userName = "";
  if (username) {
    userName = username.trim();
  } else {
    const cleanFirstName = first_name ? first_name.trim() : "";
    const cleanLastName = last_name ? last_name.trim() : "";
    userName = `${cleanFirstName} ${cleanLastName}`.trim();
  }

  try {
    // 💡 DAGDAGAN NG /auth DITO: /api/auth/login
    const response = await fetch(`${BACK_END_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        username: userName,
        password: password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed. Please try again.");
    }

    return data;
  } catch (error) {
    console.error("API Error in loginUser:", error);
    throw error;
  }
};
