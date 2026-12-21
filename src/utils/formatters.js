import { ENTRIES_PER_PAGE } from "../data/newsEntries.js";

const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

export function formatDateDisplay(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  return `${MONTHS[m - 1]} ${String(d).padStart(2, "0")}, ${y}`;
}

export function pad2(num) {
  return String(num).padStart(2, "0");
}

export function getTotalPages(totalCount) {
  return Math.max(1, Math.ceil(totalCount / ENTRIES_PER_PAGE));
}

export function splitWithWordHighlight(sentence, word) {
  const safeWord = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const splitRegex = new RegExp(`(\\b${safeWord}[a-z]*\\b)`, "gi");
  const matchRegex = new RegExp(`^${safeWord}[a-z]*$`, "i");
  const parts = sentence.split(splitRegex);
  return parts.map((part, idx) => ({
    text: part,
    highlight: matchRegex.test(part),
    key: idx,
  }));
}
