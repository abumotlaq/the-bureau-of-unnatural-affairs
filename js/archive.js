"use strict";

import { createId, createOfficialNote, normalizeText, isValidRecord } from "./utils.js";

export const createRecord = (input, records, now = new Date()) => {
  const name = normalizeText(input.name ?? "");
  const description = String(input.description ?? "").trim();
  const strangeness = Number(input.strangeness);
  const record = {
    id: createId(new Set(records.map(({ id }) => id)), now),
    name,
    description,
    category: input.category,
    status: input.status,
    strangeness,
    officialNote: createOfficialNote(),
    createdAt: now.toISOString()
  };
  if (!isValidRecord(record)) throw new TypeError("Please complete every field with valid values.");
  return record;
};

export const getVisibleRecords = (records, filters) => {
  const query = filters.query.trim().toLocaleLowerCase();
  const visible = records.filter((record) => {
    const matchesText = !query || `${record.name} ${record.description}`.toLocaleLowerCase().includes(query);
    return matchesText
      && (filters.category === "all" || record.category === filters.category)
      && (filters.status === "all" || record.status === filters.status);
  });
  const comparators = {
    newest: (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    oldest: (a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt),
    strangest: (a, b) => b.strangeness - a.strangeness || Date.parse(b.createdAt) - Date.parse(a.createdAt)
  };
  return visible.toSorted(comparators[filters.sort] ?? comparators.newest);
};

export const deleteRecord = (records, id) => {
  const index = records.findIndex((record) => record.id === id);
  if (index === -1) return records;
  return [...records.slice(0, index), ...records.slice(index + 1)];
};

export const getStatistics = (records) => {
  const total = records.length;
  const open = records.filter(({ status }) => status === "investigating").length;
  const averageStrangeness = total
    ? (records.reduce((sum, { strangeness }) => sum + strangeness, 0) / total).toFixed(1)
    : "—";
  return { total, open, averageStrangeness };
};
