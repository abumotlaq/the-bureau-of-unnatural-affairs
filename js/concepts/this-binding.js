"use strict";

const clerk = {
  name: "M. Vale",
  identify(prefix, suffix) {
    return `${prefix}${this.name}${suffix}`;
  }
};

console.log(clerk.identify.call(clerk, "Filed by ", ".")); // call: arguments listed individually
console.log(clerk.identify.apply(clerk, ["Filed by ", "."])); // apply: arguments in an array
const boundIdentify = clerk.identify.bind(clerk, "Filed by ");
console.log(boundIdentify(".")); // bind: create a function with a fixed receiver

// App event handlers use explicit state and arrow callbacks instead of relying
// on dynamic `this`, so these binding tools are unnecessary in core app logic.
