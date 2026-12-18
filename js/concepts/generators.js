"use strict";

// A generator creates values only when the caller asks for the next one.
function* fileNumberSequence(prefix = "DEMO") {
  let number = 1;
  while (true) yield `${prefix}-${String(number++).padStart(3, "0")}`;
}

const numbers = fileNumberSequence();
console.log(numbers.next().value); // DEMO-001
console.log(numbers.next().value); // DEMO-002

// The live archive uses random unique IDs, not an unbounded generated sequence:
// a generator would add machinery without helping this small registry.
