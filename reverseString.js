function reverseString(string) {
  if (typeof string !== "string") {
    return "";
  }

  const reversedString = [...string];

  for (let i = 0; i < Math.floor(reversedString.length / 2); i++) {
    const lastIndex = reversedString.length - (i + 1);

    [reversedString[i], reversedString[lastIndex]] = [
      reversedString[lastIndex],
      reversedString[i],
    ];
  }

  return reversedString.join("");
}

module.exports = reverseString;
