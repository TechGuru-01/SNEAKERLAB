const BACK_END_URL = import.meta.env.VITE_BACK_END_URL;

/**
 * Sends form registration details to the signup endpoint.
 * @param {Object} formData - Form input fields collected from the UI.
 * @returns {Object} Server parsed JSON data.
 */
export const registerUser = async (formData) => {
  const { name, email, shoeSize, phone, address, password } = formData || {};

  try {
    const response = await fetch(
      `${BACK_END_URL}/api/auth/signup/signup-form`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          provider: "credentials", // Default provider for form email/pass auth
          name: name?.trim(),
          email: email?.trim(),
          phone: phone?.trim(),
          address: address?.trim(),
          size: shoeSize?.trim(), // Map local state variable 'shoeSize' to API 'size' key
          password: password, // Passwords shouldn't be trimmed because spaces can be intentional
        }),
      },
    );

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error in registerUser:", error);
    throw error; // Re-throw to let the component catch network failures
  }
};
