"use strict";

const recordIds = ["MIT-DEMO-001", "MIT-DEMO-002"];
const iterator = recordIds[Symbol.iterator]();
console.log(iterator.next().value);
console.log(iterator.next().done); // false

const throttle = (callback, interval) => {
  let lastRun = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastRun < interval) return;
    lastRun = now;
    callback(...args);
  };
};
const logInspection = throttle((id) => console.log(`Inspecting ${id}`), 250);
logInspection(recordIds[0]);

// The app debounces search because it should run after typing pauses. Throttle
// and manual iterators are shown here; neither is needed for its small lists.
