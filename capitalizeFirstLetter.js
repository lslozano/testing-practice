function capitalizeFirstLetter(string) {
  if (typeof string !== "string") return "";

  const capitalizedFirstLetter =
    string.charAt(0).toUpperCase() + string.slice(1);

  return capitalizedFirstLetter;
}

module.exports = capitalizeFirstLetter;
