"use strict";

export const CATEGORIES = Object.freeze([
  { value: "temporal", label: "Temporal Affairs" },
  { value: "objects", label: "Unlicensed Objects" },
  { value: "shadows", label: "Shadow & Reflection" },
  { value: "messages", label: "Unsent Correspondence" },
  { value: "spatial", label: "Spatial Irregularities" },
  { value: "other", label: "Other Matters" }
]);

export const STATUSES = Object.freeze([
  { value: "investigating", label: "Under investigation" },
  { value: "documented", label: "Documented" },
  { value: "closed", label: "Closed (allegedly)" }
]);

export const STATUS_LABELS = Object.freeze(Object.fromEntries(STATUSES.map(({ value, label }) => [value, label])));
export const CATEGORY_LABELS = Object.freeze(Object.fromEntries(CATEGORIES.map(({ value, label }) => [value, label])));

const OFFICIAL_NOTES = Object.freeze([
  "The department acknowledges the report while declining to confirm the laws of physics involved.",
  "Witness statements have been filed in a drawer that was not present yesterday.",
  "This occurrence is considered credible, pending reality's written response.",
  "Further observation is advised. Direct eye contact is not.",
  "The object has been assigned a temporary place in permanent records.",
  "No precedent exists. An effort is being made not to create one."
]);

export const createId = (existingIds = new Set(), now = new Date()) => {
  const datePart = now.getFullYear().toString();
  let id;
  do {
    const token = globalThis.crypto?.randomUUID?.().replaceAll("-", "").slice(0, 7).toUpperCase()
      ?? Math.random().toString(36).slice(2, 9).toUpperCase();
    id = `MIT-${datePart}-${token}`;
  } while (existingIds.has(id));
  return id;
};

export const createOfficialNote = () => OFFICIAL_NOTES[Math.floor(Math.random() * OFFICIAL_NOTES.length)];

export const normalizeText = (value) => value.trim().replace(/\s+/gu, " ");

export const isValidRecord = (record) => Boolean(
  record
  && typeof record === "object"
  && typeof record.id === "string"
  && typeof record.name === "string"
  && record.name.length >= 2
  && record.name.length <= 80
  && typeof record.description === "string"
  && record.description.length >= 10
  && record.description.length <= 600
  && CATEGORIES.some(({ value }) => value === record.category)
  && STATUSES.some(({ value }) => value === record.status)
  && Number.isInteger(record.strangeness)
  && record.strangeness >= 1
  && record.strangeness <= 10
  && typeof record.officialNote === "string"
  && !Number.isNaN(Date.parse(record.createdAt))
);

export const formatDate = (dateString) => new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "2-digit",
  timeZone: "UTC"
}).format(new Date(dateString));

export const debounce = (callback, delay = 180) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
};

export const createSearchPredicate = (query) => {
  const needle = query.trim().toLocaleLowerCase();
  return ({ name, description }) => !needle
    || `${name} ${description}`.toLocaleLowerCase().includes(needle);
};
