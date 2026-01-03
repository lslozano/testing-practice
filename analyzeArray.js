const hasInvalidInput = (array) => {
  return (
    array === undefined ||
    (typeof array !== "object" && !Array.isArray(array)) ||
    array.length === 0
  );
};

const hasInvalidContent = (array) => {
  const invalidElement = array.find((element) => typeof element !== "number");

  return invalidElement;
};

function analyzeArray(array) {
  if (hasInvalidInput(array)) {
    throw new Error("Please provide an array with numbers as an argument");
  }

  if (hasInvalidContent(array) !== undefined) {
    throw new Error("Please provide an array with numbers as an argument");
  }

  const sortedArray = array.sort((a, b) => a - b);

  const minValue = sortedArray[0];
  const maxValue = sortedArray[sortedArray.length - 1];
  const average = Math.floor(
    sortedArray.reduce((acc, currentValue) => acc + currentValue, 0) /
      sortedArray.length
  );
  const length = sortedArray.length;

  const result = { average, min: minValue, max: maxValue, length };
  return result;
}

module.exports = analyzeArray;
