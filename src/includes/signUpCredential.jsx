const BACK_END_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Sends form registration details to the signup endpoint.
 * @param {Object} formData - Form input fields collected from the UI.
 * @returns {Object} Server parsed JSON data.
 */
export const registerUser = async (formData) => {
  const {
    first_name,
    last_name,
    email,
    shoeSize,
    phone,
    address,
    password,
    confirm_password
  } = formData || {};

  try {
    const response = await fetch(`${BACK_END_URL}/api/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept" : "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        provider: "credentials",
        role: "user",
        first_name: first_name?.trim(),
        last_name: last_name?.trim(),
        email: email?.trim(),
        phone: phone?.trim(),
        address: address?.trim(),
        shoeSize: shoeSize?.trim(), // 1. Inayos ang key name papuntang 'shoeSize'
        password: password,
        confirm_password: confirm_password // 2. Isinama na ang confirm_password
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create account.");
    }

    return data;
  } catch (error) {
    console.error("API Error in registerUser:", error);
    throw error;
  }
};
