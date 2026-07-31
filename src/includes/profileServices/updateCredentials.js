const BACK_END_URL = import.meta.env.VITE_API_BASE_URL;

export const updateUser = async (formData) => {
  const { first_name, last_name, phone, address, size } = formData || {};

  try {
    const response = await fetch(`${BACK_END_URL}/api/auth/update-profile`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        first_name: (first_name || "").trim(),
        last_name: (last_name || "").trim(),
        phone: (phone || "").trim(),
        address: (address || "").trim(),
        size: (size || "").trim(),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to update profile. Please try again.",
      );
    }

    return data;
  } catch (error) {
    console.error("API Error in updateCredentials:", error);
    throw error;
  }
};
