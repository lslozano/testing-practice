const getCharCode = (letter) => {
  const charCode = letter.charCodeAt(0);

  return charCode;
};

const getMinimumRange = (charCode) => {
  if (charCode >= 65 && charCode <= 90) {
    return 65;
  }

  if (charCode >= 97 && charCode <= 122) {
    return 97;
  }
};

const getCipheredCharCode = (charCode, minimumRange, shiftFactor) => {
  const cipheredCharCode =
    ((charCode - minimumRange + shiftFactor) % 26) + minimumRange;

  return cipheredCharCode;
};

const hasInvalidEntries = (string, shiftFactor) => {
  return (
    typeof string !== "string" ||
    string === "" ||
    typeof shiftFactor !== "number" ||
    shiftFactor < 0
  );
};

function caesarCipher(string, shiftFactor) {
  if (hasInvalidEntries(string, shiftFactor)) {
    throw new Error(
      "Please provide a non empty string and a number from 0 and above"
    );
  }

  const codesAndNonAlphabeticalCharacters = string.split("").map((letter) => {
    const charCode = getCharCode(letter);

    if (charCode < 65 || (charCode > 90 && charCode < 97) || charCode > 122) {
      return letter;
    }

    const minimumRange = getMinimumRange(charCode);
    const cipheredCharCode = getCipheredCharCode(
      charCode,
      minimumRange,
      shiftFactor
    );

    return cipheredCharCode;
  });

  const cipheredString = codesAndNonAlphabeticalCharacters.map((element) => {
    if (typeof element !== "number") {
      return element;
    }

    return String.fromCharCode(element);
  });

  const result = cipheredString.join("");

  return result;
}

module.exports = caesarCipher;
