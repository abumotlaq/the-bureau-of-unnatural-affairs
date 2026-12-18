import assert from "node:assert/strict";
import test from "node:test";
import { createRecord, deleteRecord, getStatistics, getVisibleRecords } from "../js/archive.js";
import { readArchive, STORAGE_KEY, writeArchive } from "../js/storage.js";

const fixedDate = new Date("2026-12-18T12:00:00.000Z");
const records = [
  { id: "a", name: "Door to yesterday", description: "It opens into last Tuesday.", category: "temporal", status: "investigating", strangeness: 8, createdAt: "2026-12-17T00:00:00Z", officialNote: "Filed." },
  { id: "b", name: "Nobody shadow", description: "A shadow follows the clerk.", category: "shadows", status: "documented", strangeness: 4, createdAt: "2026-12-16T00:00:00Z", officialNote: "Filed." }
];

const createMemoryStorage = () => {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    setRaw: (key, value) => values.set(key, value)
  };
};

test("creates a normalized unique record and rejects invalid input", () => {
  const record = createRecord({
    name: "  Future   letter ",
    description: "  A letter from tomorrow. ",
    category: "messages",
    status: "investigating",
    strangeness: "10"
  }, records, fixedDate);
  assert.equal(record.name, "Future letter");
  assert.equal(record.strangeness, 10);
  assert.equal(record.createdAt, fixedDate.toISOString());
  assert.ok(!records.some(({ id }) => id === record.id));
  assert.throws(() => createRecord({
    name: "",
    description: "x",
    category: "unknown",
    status: "closed",
    strangeness: "42"
  }, [], fixedDate), TypeError);
  assert.throws(() => createRecord({
    name: "x".repeat(81),
    description: "A sufficiently long description.",
    category: "messages",
    status: "closed",
    strangeness: "5"
  }, [], fixedDate), TypeError);
  assert.throws(() => createRecord({
    name: "Valid name",
    description: "x".repeat(601),
    category: "messages",
    status: "closed",
    strangeness: "5"
  }, [], fixedDate), TypeError);
});

test("searches, filters, and sorts without mutating the archive", () => {
  const snapshot = structuredClone(records);
  assert.deepEqual(getVisibleRecords(records, {
    query: "TUESDAY", category: "all", status: "all", sort: "newest"
  }).map(({ id }) => id), ["a"]);
  assert.deepEqual(getVisibleRecords(records, {
    query: "", category: "temporal", status: "investigating", sort: "newest"
  }).map(({ id }) => id), ["a"]);
  assert.deepEqual(getVisibleRecords(records, {
    query: "", category: "all", status: "all", sort: "strangest"
  }).map(({ id }) => id), ["a", "b"]);
  assert.deepEqual(records, snapshot);
});

test("deletes a matching record and calculates archive statistics", () => {
  assert.deepEqual(deleteRecord(records, "a").map(({ id }) => id), ["b"]);
  assert.equal(deleteRecord(records, "missing"), records);
  assert.deepEqual(getStatistics(records), { total: 2, open: 1, averageStrangeness: "6.0" });
  assert.deepEqual(getStatistics([]), { total: 0, open: 0, averageStrangeness: "—" });
});

test("persists and restores valid records, while reporting malformed saved data", () => {
  const storage = createMemoryStorage();
  assert.equal(readArchive(storage).records, null);
  assert.equal(writeArchive(records, storage), null);
  assert.deepEqual(readArchive(storage).records, records);
  storage.setRaw(STORAGE_KEY, "{bad json");
  assert.match(readArchive(storage).issue, /could not be read/u);
  storage.setRaw(STORAGE_KEY, '[{"invalid":true}]');
  assert.match(readArchive(storage).issue, /invalid/u);
});
