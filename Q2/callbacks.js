// Q2 - Promises: resolvedPromise & rejectedPromise
// Student: 101421575

function resolvedPromise() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("resolvedPromise: done after 500ms"), 500);
  });
}

function rejectedPromise() {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error("rejectedPromise: failed after 500ms")), 500);
  });
}

// --- Demo ---
resolvedPromise()
  .then((msg) => console.log("Q2 resolved →", msg))
  .catch((err) => console.error("Q2 unexpected error →", err));

rejectedPromise()
  .then((msg) => console.log("Q2 unexpected success →", msg))
  .catch((err) => console.error("Q2 rejected →", err.message));

module.exports = { resolvedPromise, rejectedPromise };
