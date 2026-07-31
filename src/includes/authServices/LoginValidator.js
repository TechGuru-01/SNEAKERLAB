// loginValidationHelper.js
export default function loginValidationHelper(username = "", password = "") {
  const cleanUsername = typeof username === "string" ? username.trim() : "";
  const cleanPassword = typeof password === "string" ? password.trim() : "";

  const newErrors = {};

  if (!cleanUsername) {
    newErrors.username = "Please enter your username";
  }

  if (!cleanPassword) {
    newErrors.password = "Please enter your password";
  }

  return newErrors;
}
