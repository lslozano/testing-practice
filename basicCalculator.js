function checkIntegerValidity(valueOne, valueTwo) {
  return typeof valueOne !== "number" || typeof valueTwo !== "number";
}

const basicCalculator = {
  add: function (valueOne, valueTwo) {
    if (checkIntegerValidity(valueOne, valueTwo)) {
      return "Please provide two valid integers";
    }

    const result = valueOne + valueTwo;

    return result;
  },
  substract: function (valueOne, valueTwo) {
    if (checkIntegerValidity(valueOne, valueTwo)) {
      return "Please provide two valid integers";
    }

    const result = valueOne - valueTwo;

    return result;
  },
  divide: function (valueOne, valueTwo) {
    if (checkIntegerValidity(valueOne, valueTwo)) {
      return "Please provide two valid integers";
    }

    if (valueOne === 0 || valueTwo === 0) {
      throw new Error("Please do not pass zero as a value");
    }

    const result = valueOne / valueTwo;

    return result;
  },
  multiply: function (valueOne, valueTwo) {
    if (checkIntegerValidity(valueOne, valueTwo)) {
      return "Please provide two valid integers";
    }

    if (valueOne === 0 || valueTwo === 0) {
      return 0;
    }

    const result = valueOne * valueTwo;

    return result;
  },
};

module.exports = basicCalculator;
