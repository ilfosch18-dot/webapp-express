function isValidString(value) {
  return typeof value === "string" && value.trim() !== "";
}

export default isValidString;
