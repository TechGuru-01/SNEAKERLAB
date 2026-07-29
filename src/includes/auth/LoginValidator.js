
export default function loginValidationHelper(formData) {
  const { first_name = "", last_name = "", password = "" } = formData || {};
  const cleanFirstName = first_name ? first_name.trim : "";
  const cleanLastName = last_name ? last_name : "";
  const username = `${cleanFirstName} ${cleanLastName}`.trim();

  const newErrors = {};

  if (!username) {
    newErrors.username = "Please enter your username";
  }
  if (!password) {
    newErrors.password = "Please enter your password";
  } else if (password !== password) {
    newErrors.password = "Please make sure to enter the correct password";
  }
  return newErrors;
}
