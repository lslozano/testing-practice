/*
Write tests for the following, and then make the tests pass!

5.- An analyzeArray function that takes an array of numbers and returns an object with the following properties: average, min, max, and length.

const object = analyzeArray([1,8,3,4,2,6]);

object == {
   average: 4,
   min: 1,
   max: 8,
   length: 6
};
*/

const capitalizeFirstLetter = require("./capitalizeFirstLetter.js");
const reverseString = require("./reverseString.js");
const basicCalculator = require("./basicCalculator.js");
const caesarCipher = require("./caesarCipher.js");
const analyzeArray = require("./analyzeArray.js");

describe.skip("Capitalize First Letter of a String Function", () => {
  it("should exist", () => {
    expect(capitalizeFirstLetter).toBeDefined();
  });

  it("should be typeof function", () => {
    expect(capitalizeFirstLetter).toBeInstanceOf(Function);
  });

  it("should return an empty string if another type of value is passed", () => {
    const result = capitalizeFirstLetter(1);
    const expectedResult = "";

    expect(result).toBe(expectedResult);
  });

  it("should return a string with the first letter capitalized", () => {
    const result = capitalizeFirstLetter("hello");
    const expectedResult = "Hello";

    expect(result).toBe(expectedResult);
  });
});

describe.skip("Reverse a String Function", () => {
  it("should exist", () => {
    expect(reverseString).toBeDefined();
  });

  it("should be of type function", () => {
    expect(reverseString).toBeInstanceOf(Function);
  });

  it("should return an empty string if another type of value is passed", () => {
    const result = reverseString(1);
    const expectedResult = "";

    expect(result).toBe(expectedResult);
  });

  it("should return the passed reversed string", () => {
    const result = reverseString("hello");
    const expectedResult = "olleh";

    expect(result).toBe(expectedResult);
  });
});

describe.skip("Basic Calculator", () => {
  it("should exist", () => {
    expect(basicCalculator).toBeDefined();
  });

  it("should contain basic operations props and be type function", () => {
    const calculatorOperations = ["add", "substract", "divide", "multiply"];

    calculatorOperations.forEach((operation) => {
      expect(basicCalculator[operation]).toBeInstanceOf(Function);
    });
  });

  it("should return a string when invalid integers are provided", () => {
    for (const key in basicCalculator) {
      const result = basicCalculator[key]("hello", undefined);
      const expectedResult = "Please provide two valid integers";

      expect(result).toBe(expectedResult);
    }
  });

  describe("Operations", () => {
    it("should add correctly", () => {
      const result = basicCalculator.add(1, 2);
      const expectedResult = 3;

      expect(result).toBe(expectedResult);
    });

    it("should substract correctly", () => {
      const result = basicCalculator.substract(0, 2);
      const expectedResult = -2;

      expect(result).toBe(expectedResult);
    });

    it("should throw for division if a zero is passed", () => {
      expect(() => basicCalculator.divide(10, 0)).toThrow();
    });

    it("should divide correctly", () => {
      const result = basicCalculator.divide(14, 7);
      const expectedResult = 2;

      expect(result).toBe(expectedResult);
    });

    it("should return zero if a zero is passed as a value for multiply", () => {
      const result = basicCalculator.multiply(0, 0);
      const expectedResult = 0;

      expect(result).toBe(expectedResult);
    });

    it("should multiply correctly", () => {
      const result = basicCalculator.multiply(80, 2);
      const expectedResult = 160;

      expect(result).toBe(expectedResult);
    });
  });
});

describe.skip("Caesar Cipher", () => {
  it("should be defined", () => {
    expect(caesarCipher).toBeDefined();
  });

  it("should be instance of Function", () => {
    expect(caesarCipher).toBeInstanceOf(Function);
  });

  it("should take two values: a non empty string and a number from 0 and above; in that order", () => {
    expect(() => caesarCipher(0, -1)).toThrow();
    expect(() => caesarCipher("", 1)).toThrow();
    expect(() => caesarCipher("hello", -1)).toThrow();
    expect(() => caesarCipher("hello", 1)).not.toThrow();
  });

  it("should return a string", () => {
    const result = caesarCipher("a", 1);
    const expectedResult = "b";

    expect(result).toBe(expectedResult);
  });

  it("should return a properly cyphered string based on the shift factor", () => {
    const examples = [
      { string: "hello", factor: 3 },
      { string: "Hello", factor: 1 },
      { string: "z", factor: 1 },
      { string: "Z", factor: 1 },
      { string: "a", factor: 26 },
      { string: "Hello, World!", factor: 3 },
    ];

    const expectedFromExamples = [
      "khoor",
      "Ifmmp",
      "a",
      "A",
      "a",
      "Khoor, Zruog!",
    ];

    examples.forEach((example, index) => {
      const { string, factor } = example;

      const result = caesarCipher(string, factor);
      const expectedResult = expectedFromExamples[index];

      expect(result).toBe(expectedResult);
    });
  });
});

describe("Analyze Array Function", () => {
  it("should be defined", () => {
    expect(analyzeArray).toBeDefined();
  });

  it("should be an instance of Function", () => {
    expect(analyzeArray).toBeInstanceOf(Function);
  });

  it("should receive an array of only numbers", () => {
    expect(() => analyzeArray()).toThrow();
    expect(() => analyzeArray("hello")).toThrow();
    expect(() => analyzeArray(1)).toThrow();
    expect(() => analyzeArray([])).toThrow();
    expect(() => analyzeArray([1, "hello", "goodbye"])).toThrow();
    expect(() => analyzeArray([1, 2, 3])).not.toThrow();
  });

  it("should return an object", () => {
    const result = analyzeArray([1, 2, 3]);
    const expectedResult = "object";

    expect(typeof result).toBe(expectedResult);
  });

  it("should return an object with average, min, max, and length props", () => {
    const properties = ["average", "min", "max", "length"];

    const result = analyzeArray([1, 2, 3]);

    properties.forEach((property) => expect(result).toHaveProperty(property));
  });

  it("should return an object with the correct props and values", () => {
    const results = [
      analyzeArray([1]),
      analyzeArray([1, 2]),
      analyzeArray([1, 8, 3, 4, 2, 6]),
    ];

    const expectedResults = [
      {
        average: 1,
        min: 1,
        max: 1,
        length: 1,
      },
      {
        average: 1,
        min: 1,
        max: 2,
        length: 2,
      },
      {
        average: 4,
        min: 1,
        max: 8,
        length: 6,
      },
    ];

    results.forEach((result, index) => {
      expect(result).toEqual(expectedResults[index]);
    });
  });
});
