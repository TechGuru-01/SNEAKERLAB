const BACK_END_URL = import.meta.env.VITE_API_BASE_URL;

export const accountDetails = async () => {
  try {
    const response = await fetch(`${BACK_END_URL}/api/auth/profile`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });
    const data = response.headers
      .get("content-type")
      ?.includes("application/json")
      ? await response.json()
      : {};

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch credentials.");
    }
    return data;
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw error;
  }
};
