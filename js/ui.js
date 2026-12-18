"use strict";

import { CATEGORY_LABELS, STATUS_LABELS, formatDate } from "./utils.js";
import { getStatistics, getVisibleRecords } from "./archive.js";

const makeElement = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};

const renderMeter = (value) => {
  const meter = makeElement("span", "strangeness-meter");
  meter.setAttribute("aria-label", `Strangeness ${value} out of 10`);
  for (let index = 1; index <= 10; index += 1) {
    const tick = document.createElement("i");
    if (index <= value) tick.classList.add("active");
    meter.append(tick);
  }
  return meter;
};

const makeCard = (record) => {
  const card = makeElement("article", "file-card");
  card.tabIndex = 0;
  card.dataset.recordId = record.id;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Open file ${record.id}: ${record.name}`);

  const top = makeElement("div", "card-top");
  top.append(makeElement("span", "file-number", record.id));
  const status = makeElement("span", "status-tag", STATUS_LABELS[record.status]);
  status.dataset.status = record.status;
  top.append(status);

  const title = makeElement("h3", "", record.name);
  const description = makeElement("p", "card-description", record.description);
  const footer = makeElement("div", "card-footer");
  const metadata = makeElement("div", "card-meta");
  metadata.append(makeElement("span", "", CATEGORY_LABELS[record.category]), makeElement("span", "", formatDate(record.createdAt)));
  const weirdness = makeElement("div", "strangeness");
  weirdness.append(renderMeter(record.strangeness), makeElement("strong", "", String(record.strangeness)));
  footer.append(metadata, weirdness);
  card.append(top, title, description, footer);
  return card;
};

const populateSelect = (select, options) => {
  options.forEach(({ value, label }) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.append(option);
  });
};

export const createArchiveView = ({ categories, statuses, onOpen, onDelete }) => {
  const grid = document.querySelector("#file-grid");
  const emptyState = document.querySelector("#empty-state");
  const dialog = document.querySelector("#detail-dialog");
  const detailBody = document.querySelector("#detail-body");
  const toastRegion = document.querySelector("#toast-region");

  populateSelect(document.querySelector("#category-filter"), categories);
  populateSelect(document.querySelector("#status-filter"), statuses);
  populateSelect(document.querySelector('[name="category"]'), categories);
  populateSelect(document.querySelector('[name="status"]'), statuses);

  const render = ({ records, filters }) => {
    grid.replaceChildren();
    const visibleRecords = getVisibleRecords(records, filters);
    visibleRecords.forEach((record) => grid.append(makeCard(record)));
    emptyState.hidden = visibleRecords.length > 0;
    document.querySelector("#results-count").textContent = `${visibleRecords.length} ${visibleRecords.length === 1 ? "FILE" : "FILES"}`;
    const stats = getStatistics(records);
    document.querySelector("#stat-total").textContent = String(stats.total).padStart(2, "0");
    document.querySelector("#stat-open").textContent = String(stats.open).padStart(2, "0");
    document.querySelector("#stat-strangeness").textContent = stats.averageStrangeness;
  };

  const showDetails = (record) => {
    detailBody.replaceChildren();
    document.querySelector("#detail-topline").replaceChildren(
      document.createTextNode("ARCHIVE COPY "),
      Object.assign(document.createElement("b"), { textContent: "·" }),
      document.createTextNode(` ${STATUS_LABELS[record.status].toUpperCase()}`)
    );
    const number = makeElement("p", "detail-number", record.id);
    const title = makeElement("h2", "detail-title", record.name);
    title.id = "detail-title";
    const description = makeElement("p", "detail-description", record.description);
    const note = makeElement("blockquote", "official-note", `“${record.officialNote}”`);
    const metadata = makeElement("div", "detail-metadata");
    const fields = [
      ["DEPARTMENT", CATEGORY_LABELS[record.category]],
      ["STATUS", STATUS_LABELS[record.status]],
      ["REGISTERED", formatDate(record.createdAt)],
      ["STRANGENESS INDEX", `${record.strangeness} / 10`]
    ];
    fields.forEach(([label, value]) => {
      const wrapper = document.createElement("div");
      wrapper.append(makeElement("span", "", label), makeElement("strong", "", value));
      metadata.append(wrapper);
    });
    const actions = makeElement("div", "detail-actions");
    const remove = makeElement("button", "delete-button", "Remove this file");
    remove.type = "button";
    remove.dataset.deleteId = record.id;
    const close = makeElement("button", "secondary-button", "Return to index");
    close.type = "button";
    close.dataset.closeDialog = "";
    actions.append(remove, close);
    detailBody.append(number, title, description, note, metadata, actions);
    if (!dialog.open) dialog.showModal();
  };

  const showToast = (message, type = "success") => {
    const toast = makeElement("div", `toast${type === "warning" ? " warning" : ""}`, message);
    toastRegion.append(toast);
    setTimeout(() => toast.remove(), 4200);
  };

  document.querySelector("#file-grid").addEventListener("click", (event) => {
    const card = event.target.closest("[data-record-id]");
    if (card) onOpen(card.dataset.recordId);
  });
  document.querySelector("#file-grid").addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-record-id]")) {
      event.preventDefault();
      onOpen(event.target.dataset.recordId);
    }
  });
  detailBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete-id]");
    if (button) onDelete(button.dataset.deleteId);
  });
  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  return { render, showDetails, showToast };
};
