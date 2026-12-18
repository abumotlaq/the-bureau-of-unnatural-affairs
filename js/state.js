"use strict";

export const createArchiveState = (initialRecords = []) => {
  let records = structuredClone(initialRecords);
  let filters = { query: "", category: "all", status: "all", sort: "newest" };
  const subscribers = new Set();
  const getSnapshot = () => ({ records: structuredClone(records), filters: { ...filters } });
  const notify = () => subscribers.forEach((subscriber) => subscriber(getSnapshot()));

  return Object.freeze({
    getSnapshot,
    subscribe(subscriber) {
      subscribers.add(subscriber);
      return () => subscribers.delete(subscriber);
    },
    setRecords(nextRecords) {
      records = structuredClone(nextRecords);
      notify();
    },
    setFilter(key, value) {
      if (!Object.hasOwn(filters, key)) throw new TypeError(`Unknown archive filter: ${key}`);
      filters = { ...filters, [key]: value };
      notify();
    }
  });
};
