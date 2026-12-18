"use strict";

import { CATEGORIES, STATUSES, STATUS_LABELS, debounce } from "./utils.js";
import { createRecord, deleteRecord } from "./archive.js";
import { readArchive, writeArchive } from "./storage.js";
import { createArchiveState } from "./state.js";
import { createArchiveView } from "./ui.js";

const makeSample = (id, name, description, category, status, strangeness, createdAt, officialNote) => ({
  id, name, description, category, status, strangeness, createdAt, officialNote
});

const sampleRecords = [
  makeSample("MIT-2026-0A91F2C", "The door to last Tuesday", "A green service door appeared in the east stairwell. It opens onto the same corridor, except it is always 3:14 pm on the previous Tuesday.", "temporal", "documented", 8, "2026-10-17T10:24:00.000Z", "The door has been entered into the building plan. The building denies having a plan."),
  makeSample("MIT-2026-0B38D7A", "A shadow without an owner", "A second shadow follows the night porter around the records room. It remains at its desk when the porter goes home.", "shadows", "investigating", 7, "2026-11-03T08:12:00.000Z", "Two statements were taken. One was from the shadow."),
  makeSample("MIT-2026-0C74E1B", "Key to the unremembered", "A brass key found in a coat pocket fits no known lock. Anyone holding it recalls a dream they never had, in excellent detail.", "objects", "documented", 9, "2026-11-19T13:45:00.000Z", "The key has been stored in a locked cabinet. The cabinet is currently being interviewed."),
  makeSample("MIT-2026-0D26A5F", "The hour that never occurred", "A wall clock counts down from 61 minutes once each night. At zero, every clock in the building skips a minute and nobody notices until asked.", "temporal", "closed", 6, "2026-12-01T17:02:00.000Z", "Closed for administrative purposes. The missing minute remains at large."),
  makeSample("MIT-2026-0E53C8D", "Letter from the person I become", "An unsigned letter arrived in handwriting matching the recipient's. It describes tomorrow's weather and apologises for a decision not yet made.", "messages", "investigating", 8, "2026-12-09T09:30:00.000Z", "Correspondence has been forwarded to its presumed point of origin."),
  makeSample("MIT-2026-0F82B4A", "The corridor that takes a breath", "Between 2:00 and 2:01 am, the north corridor lengthens by approximately one metre, then returns. The building's blueprints show no lungs.", "spatial", "documented", 5, "2026-12-14T21:16:00.000Z", "Measurements conflict with the tape measure. The tape measure has been reassigned.")
];

const loaded = readArchive();
const state = createArchiveState(loaded.records ?? sampleRecords);
const view = createArchiveView({
  categories: CATEGORIES,
  statuses: STATUSES,
  onOpen: (id) => {
    const record = state.getSnapshot().records.find((item) => item.id === id);
    if (record) view.showDetails(record);
  },
  onDelete: (id) => {
    const record = state.getSnapshot().records.find((item) => item.id === id);
    if (!record || !globalThis.confirm(`Remove ${record.id} — ${record.name} from the register?`)) return;
    state.setRecords(deleteRecord(state.getSnapshot().records, id));
    view.showToast("File removed from the register.");
    document.querySelector("#detail-dialog").close();
  }
});

state.subscribe(view.render);
view.render(state.getSnapshot());
if (loaded.records === null) {
  const storageIssue = writeArchive(state.getSnapshot().records);
  if (loaded.issue) view.showToast(loaded.issue, "warning");
  if (storageIssue) view.showToast(storageIssue, "warning");
}

const formDialog = document.querySelector("#record-dialog");
const form = document.querySelector("#record-form");
const formError = document.querySelector("#form-error");
const openForm = () => {
  formError.hidden = true;
  form.reset();
  document.querySelector("#range-value").textContent = form.elements.strangeness.value;
  formDialog.showModal();
  form.elements.name.focus();
};

document.querySelector("#open-form").addEventListener("click", openForm);
document.querySelector("#empty-add").addEventListener("click", openForm);
form.elements.strangeness.addEventListener("input", (event) => {
  document.querySelector("#range-value").textContent = event.currentTarget.value;
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.hidden = true;
  if (!form.reportValidity()) return;
  try {
    const record = createRecord(Object.fromEntries(new FormData(form)), state.getSnapshot().records);
    state.setRecords([record, ...state.getSnapshot().records]);
    formDialog.close();
    view.showToast(`File ${record.id} entered into the register.`);
  } catch (error) {
    formError.textContent = error.message;
    formError.hidden = false;
  }
});

const searchInput = document.querySelector("#search-input");
searchInput.addEventListener("input", debounce((event) => state.setFilter("query", event.target.value)));
document.querySelector("#category-filter").addEventListener("change", (event) => state.setFilter("category", event.target.value));
document.querySelector("#status-filter").addEventListener("change", (event) => state.setFilter("status", event.target.value));
document.querySelector("#sort-select").addEventListener("change", (event) => state.setFilter("sort", event.target.value));
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

state.subscribe(({ records }) => {
  const issue = writeArchive(records);
  if (issue) view.showToast(issue, "warning");
});
