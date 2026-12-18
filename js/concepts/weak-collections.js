"use strict";

// WeakMap keys are held weakly, so metadata does not keep an object alive.
const privateNotes = new WeakMap();
const file = { id: "MIT-DEMO-001" };
privateNotes.set(file, { handling: "Do not file under ordinary stationery." });
console.log(privateNotes.get(file).handling);

// WeakSet can track object membership without keeping those objects alive.
const inspectedFiles = new WeakSet();
inspectedFiles.add(file);
console.log(inspectedFiles.has(file)); // true

// This archive stores plain records in localStorage; weak collections are not
// serializable and provide no benefit for its persistent data model.
