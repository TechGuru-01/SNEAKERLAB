const BACK_END_URL = import.meta.env.VITE_API_BASE_URL;

export const registerUser = async (formData) => {
  const {
    first_name,
    last_name,
    email,
    shoeSize,
    phone,
    address,
    password,
    confirm_password,
  } = formData || {};

  try {
    const response = await fetch(`${BACK_END_URL}/api/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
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
        shoeSize: shoeSize?.trim(),
        password: password,
        confirm_password: confirm_password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const err = new Error(
        data.message || data.error || "Failed to create account.",
      );
      err.data = data;
      throw err;
    }

    return data;
  } catch (error) {
    console.error("API Error in registerUser:", error);
    throw error;
  }
};
