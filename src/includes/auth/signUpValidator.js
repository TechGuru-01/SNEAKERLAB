export default function signupValidationHelper(
  first_name = "",
  last_name = "",
  email = "",
  phone = "",
  address = "",
  password = "",
  confirmPassword = "",
) {
  const emailRegex = (emailStr) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr);
  };

  const phoneRegex = (phoneNo) => {
    return /^(09|\+639)\d{9}$/.test(phoneNo);
  };

  const newErrors = {};

  const cleanFirstName = String(first_name || "").trim();
  const cleanLastName = String(last_name || "").trim();
  const cleanEmail = String(email || "").trim();
  const cleanPhone = String(phone || "").trim();
  const cleanAddress = String(address || "").trim();
  const cleanPassword = String(password || "").trim();
  const cleanConfirmPassword = String(confirmPassword || "").trim();

  if (!cleanFirstName) {
    newErrors.first_name = "Please enter your given name";
  }

  if (!cleanLastName) {
    newErrors.last_name = "Please enter your last name";
  }

  if (!cleanEmail) {
    newErrors.email = "Please don't forget to enter your email";
  } else if (!emailRegex(cleanEmail)) {
    newErrors.email = "Please enter a valid email";
  }

  if (!cleanPhone) {
    newErrors.phone = "Please enter your phone number";
  } else if (!phoneRegex(cleanPhone)) {
    newErrors.phone = "Please enter a valid phone Number";
  }

  if (!cleanAddress) {
    newErrors.address = "Please enter your address";
  }

  if (!cleanPassword) {
    newErrors.password = "Please create a password";
  }

  if (!cleanConfirmPassword) {
    newErrors.confirmPassword = "Please confirm your password";
  } else if (cleanPassword !== cleanConfirmPassword) {
    newErrors.confirmPassword = "PASSWORDS DO NOT MATCH";
  }

  return newErrors;
}
