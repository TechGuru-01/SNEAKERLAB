const BACK_END_URL = import.meta.env.VITE_API_BASE_URL;

export const loginUser = async (formData) => {
  const { first_name, last_name, password } = formData || {};
  const cleanFirstName = first_name ? first_name.trim() : "";
  const cleanLastName = last_name ? last_name.trim() : "";
  const userName = `${cleanFirstName} ${cleanLastName}`;

  try {
    const response = await fetch(`${BACK_END_URL}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        username: userName,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error("Failed to create account.");
    }
    return data;
  } catch (error) {
    console.error("API Error in registerUser:", error);
    throw error;
  }
};
