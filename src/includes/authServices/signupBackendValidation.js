/**
 * Maps backend error responses or thrown Error objects
 * to field-specific error keys for UI input highlighters.
 *
 * @param {Error|Object} error - The error thrown by registerUser or fetch call
 * @returns {Object} Key-value pair of field names and error messages
 */
export default function parseBackendErrors(error) {
  const newErrors = {};

  const backendData = error?.data || {};
  const errorMessage =
    error?.message ||
    backendData.error ||
    backendData.message ||
    "Something went wrong";

  if (backendData.field) {
    newErrors[backendData.field] = errorMessage;
    return newErrors;
  }

  if (Array.isArray(backendData.errors)) {
    backendData.errors.forEach((err) => {
      if (err.path || err.param) {
        newErrors[err.path || err.param] = err.msg || err.message;
      }
    });
    if (Object.keys(newErrors).length > 0) return newErrors;
  }

  // 3. Smart Keyword Fallback Parsing base sa text ng error message
  const lowerMsg = errorMessage.toLowerCase();

  if (lowerMsg.includes("email")) {
    newErrors.email = errorMessage;
  } else if (lowerMsg.includes("phone") || lowerMsg.includes("number")) {
    newErrors.phone = errorMessage;
  } else if (lowerMsg.includes("password")) {
    newErrors.password = errorMessage;
  } else if (
    lowerMsg.includes("first_name") ||
    lowerMsg.includes("first name")
  ) {
    newErrors.first_name = errorMessage;
  } else if (lowerMsg.includes("last_name") || lowerMsg.includes("last name")) {
    newErrors.last_name = errorMessage;
  } else if (lowerMsg.includes("address")) {
    newErrors.address = errorMessage;
  } else {
    // General error kung walang pumasok na field
    newErrors.general = errorMessage;
  }

  return newErrors;
}
