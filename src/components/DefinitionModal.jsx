import { useEffect, useRef } from "react";
import { formatDateDisplay, splitWithWordHighlight } from "../utils/formatters";

export default function DefinitionModal({
  entries,
  entryId,
  isSaved,
  onToggleBookmark,
  onCopy,
  onClose,
  onSelectEntry,
}) {
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const idx = entryId ? entries.findIndex((item) => item.id === entryId) : -1;
  const entry = idx >= 0 ? entries[idx] : null;
  const isOpen = Boolean(entry);

  useEffect(() => {
    if (!isOpen) return;

    lastFocusedRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      if (
        lastFocusedRef.current &&
        typeof lastFocusedRef.current.focus === "function"
      ) {
        lastFocusedRef.current.focus();
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!entry) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft" && idx > 0) {
        e.preventDefault();
        onSelectEntry(entries[idx - 1].id);
      } else if (e.key === "ArrowRight" && idx < entries.length - 1) {
        e.preventDefault();
        onSelectEntry(entries[idx + 1].id);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [entry, idx, entries, onClose, onSelectEntry]);

  if (!entry) return null;

  const segments = splitWithWordHighlight(entry.example, entry.word);

  return (
    <div
      className="modal-backdrop no-print"
      id="entryModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalWord"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-topbar">
          <div className="modal-meta">
            <span className="modal-category" id="modalCategory">
              {entry.category}
            </span>
            <span className="modal-date" id="modalDate">
              {formatDateDisplay(entry.date)}
            </span>
          </div>
          <div className="modal-top-actions">
            <button
              type="button"
              className="btn-outline btn-sm"
              id="modalBookmarkBtn"
              aria-pressed={isSaved}
              onClick={() => onToggleBookmark(entry.id)}
            >
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              <span id="modalBookmarkText">
                {isSaved ? "Saved" : "Bookmark"}
              </span>
            </button>
            <button
              type="button"
              className="btn-outline btn-sm"
              id="modalCopyBtn"
              title="Copy entry to clipboard"
              onClick={() => onCopy(entry)}
            >
              Copy
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              className="modal-close"
              id="modalCloseBtn"
              aria-label="Close definition modal"
              onClick={onClose}
            >
              &times;
            </button>
          </div>
        </div>

        <div className="modal-body">
          <p className="modal-headline-label">NEWS HEADLINE</p>
          <h2 className="modal-headline" id="modalHeadline">
            {entry.headline}
          </h2>

          {entry.image && (
            <figure className="modal-figure" id="modalFigure">
              <img
                id="modalImage"
                src={`/${entry.image}`}
                alt={entry.imageCaption || entry.headline}
              />
              {entry.imageCaption && (
                <figcaption id="modalFigcaption">
                  {entry.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="modal-word-header">
            <div>
              <h3 className="modal-word" id="modalWord">
                {entry.word}
              </h3>
              <p className="modal-phonetic" id="modalPhonetic">
                {entry.partOfSpeech} &bull; {entry.phonetic}
              </p>
            </div>
          </div>

          <div className="modal-grid">
            <div className="modal-block">
              <h4>Simple English Meaning</h4>
              <p id="modalEnglishMeaning">{entry.englishMeaning}</p>
            </div>

            <div className="modal-block modal-block-telugu">
              <h4>Telugu Meaning (తెలుగు అర్థం)</h4>
              <p className="telugu-text" id="modalTeluguMeaning">
                {entry.teluguMeaning}
              </p>
            </div>
          </div>

          <div className="modal-block modal-example">
            <h4>Example Sentence</h4>
            <p id="modalExample">
              &ldquo;
              {segments.map((seg) =>
                seg.highlight ? (
                  <span key={seg.key} className="word-highlight">
                    {seg.text}
                  </span>
                ) : (
                  <span key={seg.key}>{seg.text}</span>
                )
              )}
              &rdquo;
            </p>
          </div>

          <div className="modal-grid">
            <div className="modal-block">
              <h4>Synonyms</h4>
              <div className="lex-chips" id="modalSynonyms">
                {entry.synonyms.map((s) => (
                  <span key={s} className="lex-chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-block">
              <h4>Antonyms</h4>
              <div className="lex-chips lex-chips-ant" id="modalAntonyms">
                {entry.antonyms.map((a) => (
                  <span key={a} className="lex-chip">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn-outline btn-sm"
            id="modalPrevEntryBtn"
            disabled={idx <= 0}
            onClick={() => idx > 0 && onSelectEntry(entries[idx - 1].id)}
          >
            &larr; Previous Word
          </button>
          <span className="modal-index" id="modalIndexText">
            Entry {idx + 1} of {entries.length}
          </span>
          <button
            type="button"
            className="btn-outline btn-sm"
            id="modalNextEntryBtn"
            disabled={idx >= entries.length - 1}
            onClick={() =>
              idx < entries.length - 1 && onSelectEntry(entries[idx + 1].id)
            }
          >
            Next Word &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
