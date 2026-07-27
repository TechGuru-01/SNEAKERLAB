export default function validationHelper(
  first_name = "",
  last_name = "",
  email = "",
  phone = "",
  address = "",
  password = "",
  confirmPassword = "",
) {
  const emailRegex = (emailStr) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(emailStr);
  };

  const phoneRegex = (phoneNo) => {
    return /^(09|\+639)\d{9}$/.test(phoneNo);
  };

  const newErrors = {};

  // Safely clean up values
  const cleanFirstName = String(first_name || "").trim();
  const cleanLastName = String(last_name || "").trim();
  const cleanEmail = String(email || "").trim();
  const cleanPhone = String(phone || "").trim();
  const cleanAddress = String(address || "").trim();
  const cleanPassword = String(password || "").trim();
  const cleanConfirmPassword = String(confirmPassword || "").trim();

  // 1. FIRST NAME (Pansinin ang '=' gamit at walang parenthesis sa dulo)
  if (!cleanFirstName) {
    newErrors.first_name = "Please enter your given name";
  }

  // 2. LAST NAME
  if (!cleanLastName) {
    newErrors.last_name = "Please enter your last name";
  }

  // 3. EMAIL
  if (!cleanEmail) {
    newErrors.email = "Please don't forget to enter your email";
  } else if (!emailRegex(cleanEmail)) {
    newErrors.email = "Please enter a valid email";
  }

  // 4. PHONE
  if (!cleanPhone) {
    newErrors.phone = "Please enter your phone number";
  } else if (!phoneRegex(cleanPhone)) {
    newErrors.phone = "Please enter a valid phone Number";
  }

  // 5. ADDRESS
  if (!cleanAddress) {
    newErrors.address = "Please enter your address";
  }

  // 6. PASSWORD
  if (!cleanPassword) {
    newErrors.password = "Please create a password";
  }

  // 7. CONFIRM PASSWORD
  if (!cleanConfirmPassword) {
    newErrors.confirmPassword = "Please confirm your password";
  } else if (cleanPassword !== cleanConfirmPassword) {
    newErrors.confirmPassword = "PASSWORDS DO NOT MATCH";
  }

  return newErrors;
}
