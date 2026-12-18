"use strict";

class SampleFile {
  constructor(name) {
    this.name = name;
  }

  label() {
    return `Sample: ${this.name}`;
  }
}

const file = new SampleFile("A polite void");
console.log(file.label());
console.log(Object.getPrototypeOf(file) === SampleFile.prototype); // true

// Classes are useful when many instances share behavior. Archive entries are
// plain JSON records so they can be stored in Local Storage without conversion.
