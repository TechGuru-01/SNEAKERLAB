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

  const passwordCriteria = {
    minLength: 6,
    uppercase: /[A-Z]/,
    lowercase: /[a-z]/,
    number: /[0-9]/,
    special: /[!@#$%^&*(),.?":{}|<>]/,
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
    newErrors.first_name = "Please enter your name";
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
    newErrors.phone = "Please enter your number";
  } else if (!phoneRegex(cleanPhone)) {
    newErrors.phone = "Please enter a valid number";
  }

  if (!cleanAddress) {
    newErrors.address = "Please enter your address";
  }

  if (!cleanPassword) {
    newErrors.password = "Please create a strong password";
  } else if (cleanPassword.length < passwordCriteria.minLength) {
    newErrors.password = `Password must at least be ${passwordCriteria.minLength} characters`;
  } else if (!passwordCriteria.uppercase.test(cleanPassword)) {
    newErrors.password = `Password must contain ${passwordCriteria.uppercase} characters`;
  } else if (!passwordCriteria.lowercase.test(cleanPassword)) {
    newErrors.password = `Password must contain ${passwordCriteria.lowercase} characters`;
  } else if (!passwordCriteria.number.test(cleanPassword)) {
    newErrors.password = `Password must contain ${passwordCriteria.number}`;
  } else if (!passwordCriteria.special.test(cleanPassword)) {
    newErrors.password = `Password must contain ${passwordCriteria.special} characters`;
  }

  if (!cleanConfirmPassword) {
    newErrors.confirmPassword = "Please confirm your password";
  } else if (cleanPassword !== cleanConfirmPassword) {
    newErrors.confirmPassword = "PASSWORDS DO NOT MATCH";
  }

  return newErrors;
}
