"use strict";

const impossibleSeconds = 9_007_199_254_740_993n;
console.log(impossibleSeconds + 1n); // Exact integer arithmetic beyond Number's safe range

// BigInt is useful for exact integers outside Number's safe range, but archive
// counts and dates are small ordinary numbers; JSON also does not serialize BigInt.

if (typeof WeakRef === "function") {
  let temporaryWitness = { statement: "I saw the corridor move." };
  const reference = new WeakRef(temporaryWitness);
  console.log(reference.deref()?.statement);
  temporaryWitness = null;
}

// WeakRef is intentionally not used in the app: its nondeterministic lifetime
// would make visible records unreliable, while garbage collection manages them.
