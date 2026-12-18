"use strict";

const archivedCount = "4";
console.log(Number(archivedCount) + 1); // Explicit string-to-number conversion

const record = { name: "A room with no inside", tags: ["spatial"] };
const shallowCopy = { ...record, tags: [...record.tags] };
shallowCopy.tags.push("unverified");
console.log(record.tags); // The original nested array remains unchanged.
const deepCopy = structuredClone(record);
console.log(deepCopy !== record, deepCopy.tags !== record.tags); // true true

const { name, ...metadata } = record;
console.log(name, metadata.tags);
const frozenLabels = Object.freeze({ open: "Under investigation" });
console.log(frozenLabels.open);

const notesById = new Map([["MIT-DEMO-001", "Filed under weather."]]);
console.log(notesById.get("MIT-DEMO-001"));
const tags = new Set(["spatial", "spatial", "unverified"]);
console.log([...tags]); // A Set keeps one copy of each value.

const candidates = [0, 3, 8];
console.log(candidates.some((value) => value > 5)); // true
console.log(candidates.every((value) => value >= 0)); // true
console.log(null == undefined, Boolean("")); // true, false
const optionalNote = record.note?.text ?? "No note has been filed.";
console.log(optionalNote);

// These patterns are demonstrated here rather than added to the app's data
// flow: archive records already have a small, explicit JSON-friendly shape.
