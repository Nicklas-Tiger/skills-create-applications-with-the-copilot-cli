#!/usr/bin/env node

// calculator.js
// Supported operations:
// - addition (add, +)
// - subtraction (sub, -)
// - multiplication (mul, * or x)
// - division (div, /)

// Simple Node.js CLI calculator. Usage examples:
//   node src/calculator.js add 2 3
//   node src/calculator.js + 4 5
//   node src/calculator.js divide 10 2

function showHelp() {
  console.log(`Usage: node src/calculator.js <operation> <a> <b>

Operations:
  add, +        addition
  sub, -, subtract   subtraction
  mul, *, x     multiplication
  div, /        division

Examples:
  node src/calculator.js add 2 3   # 5
  node src/calculator.js / 10 2    # 5

Issue reference: https://github.com/Nicklas-Tiger/skills-create-applications-with-the-copilot-cli/issues/6`);
}

function parseNumber(value) {
  const n = Number(value);
  if (Number.isNaN(n)) {
    throw new Error(`Invalid number: ${value}`);
  }
  return n;
}

function modulo(a, b) {
  // returns remainder of a / b
  if (b === 0) throw new Error('Modulo by zero');
  return a % b;
}

function power(base, exponent) {
  // returns base raised to exponent
  return Math.pow(base, exponent);
}

function squareRoot(n) {
  // returns the square root of n; error on negative input
  if (n < 0) throw new Error('Square root of negative number');
  return Math.sqrt(n);
}

function calculate(op, a, b) {
  switch (op) {
    case 'add':
    case '+':
      return a + b;
    case 'sub':
    case '-':
    case 'subtract':
      return a - b;
    case 'mul':
    case '*':
    case 'x':
    case 'X':
    case 'multiply':
      return a * b;
    case 'div':
    case '/':
    case 'divide':
      if (b === 0) throw new Error('Division by zero');
      return a / b;
    case 'mod':
    case '%':
      return modulo(a, b);
    case 'pow':
    case '^':
    case 'power':
      return power(a, b);
    case 'sqrt':
    case 'root':
      // unary operation: ignore second argument if provided
      return squareRoot(a);
    default:
      throw new Error(`Unknown operation: ${op}`);
  }
}

function main() {
  const args = process.argv.slice(2);
  if (args.length !== 3) {
    showHelp();
    process.exit(args.length === 0 ? 0 : 1);
  }

  const [opRaw, aRaw, bRaw] = args;
  const op = opRaw.toLowerCase();

  try {
    const a = parseNumber(aRaw);
    const b = parseNumber(bRaw);
    const result = calculate(op, a, b);
    console.log(result);
  } catch (err) {
    console.error('Error:', err.message);
    showHelp();
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { calculate, parseNumber, modulo, power, squareRoot };
