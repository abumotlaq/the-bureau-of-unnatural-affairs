"use strict";

import { isValidRecord } from "./utils.js";

export const STORAGE_KEY = "ministry-impossible-things.archive.v1";

export const readArchive = (storage = globalThis.localStorage) => {
  let raw;
  try {
    raw = storage.getItem(STORAGE_KEY);
  } catch (error) {
    return { records: null, issue: `Archive storage is unavailable: ${error.message}` };
  }
  if (raw === null) return { records: null, issue: null };
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isValidRecord)) {
      return { records: null, issue: "Saved archive data was invalid. A fresh sample register has been opened." };
    }
    return { records: parsed, issue: null };
  } catch (error) {
    const message = error instanceof SyntaxError
      ? "Saved archive data could not be read. A fresh sample register has been opened."
      : `Saved archive data could not be read: ${error.message}`;
    return { records: null, issue: message };
  }
};

export const writeArchive = (records, storage = globalThis.localStorage) => {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(records));
    return null;
  } catch (error) {
    return `Changes could not be saved to this browser: ${error.message}`;
  }
};
