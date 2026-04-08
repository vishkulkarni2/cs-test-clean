/**
 * Simple calculator with proper input validation and error handling.
 */

export function add(a, b) {
  validateNumbers(a, b);
  return a + b;
}

export function subtract(a, b) {
  validateNumbers(a, b);
  return a - b;
}

export function multiply(a, b) {
  validateNumbers(a, b);
  return a * b;
}

export function divide(a, b) {
  validateNumbers(a, b);
  if (b === 0) {
    throw new Error("Division by zero");
  }
  return a / b;
}

function validateNumbers(...nums) {
  for (const n of nums) {
    if (typeof n !== "number" || Number.isNaN(n)) {
      throw new TypeError("Arguments must be numbers");
    }
  }
}
