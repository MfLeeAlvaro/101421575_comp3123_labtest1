// Q1 - ES6 Features: lowerCaseWords
// Student: 101421575

function lowerCaseWords(input) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(input)) {
      return reject(new TypeError("Input must be an array."));
    }
    const result = input
      .filter((item) => typeof item === "string")
      .map((s) => s.toLowerCase());
    resolve(result);
  });
}

// --- Demo ---
const demoInput = ["HELLO", 123, "WoRLd", true, "ES6", null, undefined, "NodeJS"];
lowerCaseWords(demoInput)
  .then((res) => {
    console.log("Q1 resolved →", res); // ["hello", "world", "es6", "nodejs"]
  })
  .catch((err) => console.error("Q1 error →", err.message));

// Rejection example
lowerCaseWords("not-an-array").catch((err) =>
  console.error("Q1 rejection demo →", err.message)
);

module.exports = { lowerCaseWords };
