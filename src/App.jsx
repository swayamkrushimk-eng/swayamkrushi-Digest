import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ENTRIES_PER_PAGE,
  NEWS_ENTRIES,
  STORAGE_BOOKMARKS_KEY,
  STORAGE_PREFS_KEY,
} from "./data/newsEntries";
import { formatDateDisplay, getTotalPages } from "./utils/formatters";
import Masthead from "./components/Masthead";
import EntryCard from "./components/EntryCard";
import PageTurnerRail from "./components/PageTurnerRail";
import DefinitionModal from "./components/DefinitionModal";
import Toast from "./components/Toast";

function loadBookmarks() {
  try {
    const raw = localStorage.getItem(STORAGE_BOOKMARKS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

function WireframePage({ page = 1 }) {
  if (page === 2) {
    return (
      <div className="four-column-grid wireframe-grid wireframe-grid-p2">
        <section className="wireframe-box wf-full-col wf-full-col-1" aria-label="Snippets">
          <span className="wireframe-label wf-preserve-case">Snippets</span>
        </section>

        <section className="wireframe-box wf-p2-director" aria-label="From the Director's Desk">
          <div className="wf-tiles wf-tiles-3" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="wireframe-label wf-preserve-case">
            From the Director&rsquo;s Desk
          </span>
        </section>

        <section className="wireframe-box wf-p2-teachers" aria-label="Pix of the Quarter">
          <div className="wf-tiles wf-tiles-2" aria-hidden="true">
            <span />
            <span />
          </div>
          <span className="wireframe-label wf-preserve-case wf-p2-teachers-label">
            Pix of the Quarter
          </span>
        </section>

        <section className="wireframe-box wf-p2-talent" aria-label="Talent Show">
          <div className="wf-p2-talent-top">
            <span className="wireframe-label wf-preserve-case">
              Talent Show
            </span>
          </div>
        </section>

        <section className="wireframe-box wf-p2-pix-quarter" aria-label="Teachers' articles">
          <div className="wf-tiles wf-tiles-2" aria-hidden="true">
            <span />
            <span />
          </div>
          <span className="wireframe-label wf-preserve-case">
            Teachers&rsquo; articles
          </span>
        </section>
      </div>
    );
  }

  if (page === 3) {
    return (
      <div className="four-column-grid wireframe-grid wireframe-grid-p3">
        <section className="wireframe-box wf-full-col wf-full-col-1" aria-label="Trivia">
          <span className="wireframe-label wf-preserve-case">Trivia</span>
        </section>

        <section className="wireframe-box wf-p3-artbox" aria-label="Art Box">
          <div className="wf-tiles wf-tiles-2" aria-hidden="true">
            <span />
            <span />
          </div>
          <span className="wireframe-label wf-preserve-case">Art Box</span>
        </section>

        <section className="wireframe-box wf-p3-col4-top" aria-label="Filler">
          <span className="wireframe-label wf-preserve-case">Filler</span>
        </section>

        <section className="wireframe-box wf-p3-oncourse" aria-label="On Course (B.Ed contribution)">
          <div className="wf-tiles wf-tiles-3" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="wireframe-label wf-preserve-case wf-p3-oncourse-label">
            On Course (B.Ed contribution)
          </span>
        </section>

        <section className="wireframe-box wf-p3-guest" aria-label="Guest Column">
          <div className="wf-tiles wf-tiles-2" aria-hidden="true">
            <span />
            <span />
          </div>
          <span className="wireframe-label wf-preserve-case">Guest Column</span>
        </section>

        <section className="wireframe-box wf-p3-bottom wf-full-col-4" aria-label="Filler">
          <span className="wireframe-label wf-preserve-case">Filler</span>
        </section>
      </div>
    );
  }

  if (page >= 4) {
    return (
      <div className="four-column-grid wireframe-grid wireframe-grid-p4">
        <section
          className="wireframe-box wf-p4-header"
          aria-label="Celebrations Activities Developments"
        >
          <div className="wf-tiles wf-tiles-4" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <span className="wireframe-label wf-preserve-case wf-p4-header-label">
            Celebrations&nbsp;&nbsp;&nbsp;Activities&nbsp;&nbsp;&nbsp;Developments
          </span>
        </section>

        <section className="wf-p4-row2-3" aria-label="Riddles Jokes Word quiz">
          <div className="wireframe-box wf-p4-row2-cell" aria-label="Riddles">
            <span className="wireframe-label wf-preserve-case">Riddles</span>
          </div>
          <div className="wireframe-box wf-p4-row2-cell" aria-label="Jokes">
            <span className="wireframe-label wf-preserve-case">Jokes</span>
          </div>
          <div className="wireframe-box wf-p4-row2-cell" aria-label="Word quiz">
            <span className="wireframe-label wf-preserve-case">Word quiz</span>
          </div>
        </section>

        <section className="wireframe-box wf-p4-feedback" aria-label="Feedback Section">
          <div className="wf-tiles wf-tiles-4" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <span className="wireframe-label wf-preserve-case wf-p4-feedback-label">
            Feedback Section
          </span>
        </section>
      </div>
    );
  }

  return (
    <div className="four-column-grid wireframe-grid">
      <section className="wireframe-box wf-lead-story" aria-label="Lead Story With Pix">
        <div className="wf-tiles wf-tiles-3" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="wireframe-label">LEAD STORY WITH PIX</span>
      </section>

      <section className="wireframe-box wf-two-col-story" aria-label="Two Col Story">
        <div className="wf-tiles wf-tiles-2" aria-hidden="true">
          <span />
          <span />
        </div>
        <span className="wireframe-label">TWO COL STORY</span>
      </section>

      <section className="wireframe-box wf-only-pix" aria-label="Only Pix">
        <div className="wf-tiles wf-tiles-2" aria-hidden="true">
          <span />
          <span />
        </div>
        <span className="wireframe-label">ONLY PIX</span>
      </section>

      <section className="wireframe-box wf-single-col-story wf-single-col-3" aria-label="Single Col Story">
        <span className="wireframe-label">SINGLE COL STORY</span>
      </section>

      <section className="wireframe-box wf-col4-top" aria-label="General Secretary Says">
        <span className="wireframe-label wf-col4-heading">
          GENERAL
          <br />
          SECRETARY
          <br />
          SAYS
        </span>
      </section>

      <section className="wireframe-box wf-col4-row2" aria-label="DeepToon">
        <span className="wireframe-label wf-deeptoon-label">DeepToon</span>
      </section>

      <section className="wireframe-box wf-col4-row3" aria-label="What's inside">
        <span className="wireframe-label wf-col4-whats-inside">
          What&rsquo;s
          <br />
          inside
        </span>
      </section>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [bookmarks, setBookmarks] = useState(() => loadBookmarks());
  const [modalEntryId, setModalEntryId] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [transition, setTransition] = useState(null);

  const viewportRef = useRef(null);
  const gridRef = useRef(null);
  const toastTimerRef = useRef(null);

  const totalPages = getTotalPages(NEWS_ENTRIES.length);

  const pageEntries = useMemo(() => {
    const startIdx = (currentPage - 1) * ENTRIES_PER_PAGE;
    return NEWS_ENTRIES.slice(startIdx, startIdx + 6);
  }, [currentPage]);

  // Persist bookmarks
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_BOOKMARKS_KEY,
        JSON.stringify([...bookmarks])
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [bookmarks]);

  // Record last visit
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_PREFS_KEY,
        JSON.stringify({ lastVisitedAt: Date.now() })
      );
    } catch {
      // Ignore storage errors
    }
  }, [currentPage]);

  // Cleanup toast timer
  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  // Trigger 3D page-turn + sheen animation
  useEffect(() => {
    if (!transition) return;
    const grid = gridRef.current;
    const viewport = viewportRef.current;
    if (grid && viewport) {
      grid.classList.remove("anim-next", "anim-prev");
      viewport.classList.remove("sheen-next", "sheen-prev");
      void grid.offsetWidth;
      grid.classList.add(transition.dir === "next" ? "anim-next" : "anim-prev");
      viewport.classList.add(
        transition.dir === "next" ? "sheen-next" : "sheen-prev"
      );
    }
    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [transition]);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2600);
  }, []);

  const goToPage = useCallback(
    (targetPage) => {
      const next = Math.max(1, Math.min(totalPages, targetPage));
      if (next === currentPage) return;
      const dir = next > currentPage ? "next" : "prev";
      setCurrentPage(next);
      setTransition({ dir, id: Date.now() });
    },
    [currentPage, totalPages]
  );

  const handleTurnNext = useCallback(() => {
    if (currentPage >= totalPages) return;
    setCurrentPage(currentPage + 1);
    setTransition({ dir: "next", id: Date.now() });
  }, [currentPage, totalPages]);

  const handleGoBack = useCallback(() => {
    if (currentPage <= 1) return;
    setCurrentPage(currentPage - 1);
    setTransition({ dir: "prev", id: Date.now() });
  }, [currentPage]);

  const handleToggleBookmark = useCallback(
    (entryId) => {
      const entry = NEWS_ENTRIES.find((item) => item.id === entryId);
      if (!entry) return;

      setBookmarks((prev) => {
        const next = new Set(prev);
        if (next.has(entryId)) {
          next.delete(entryId);
          showToast(`Removed "${entry.word}" from Saved`);
        } else {
          next.add(entryId);
          showToast(`Saved "${entry.word}" to Bookmarks`);
        }
        return next;
      });
    },
    [showToast]
  );

  const handleCopyEntry = useCallback(
    (entry) => {
      const text = [
        `SK DIGEST — News Dictionary (${formatDateDisplay(entry.date)})`,
        `Category: ${entry.category}`,
        `Headline: ${entry.headline}`,
        `Word: ${entry.word} (${entry.partOfSpeech} ${entry.phonetic})`,
        `Meaning: ${entry.englishMeaning}`,
        `Telugu: ${entry.teluguMeaning}`,
        `Example: "${entry.example}"`,
        `Synonyms: ${entry.synonyms.join(", ")}`,
        `Antonyms: ${entry.antonyms.join(", ")}`,
      ].join("\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast(`Copied "${entry.word}" entry`),
          () => showToast("Copy unavailable in this browser context")
        );
      } else {
        showToast("Clipboard API unavailable");
      }
    },
    [showToast]
  );

  // Page keyboard navigation when modal is closed
  useEffect(() => {
    if (modalEntryId) return;

    function handleKeyDown(e) {
      if (e.key === "ArrowLeft") {
        goToPage(currentPage - 1);
      } else if (e.key === "ArrowRight") {
        goToPage(currentPage + 1);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [modalEntryId, currentPage, goToPage]);

  return (
    <div className="paper-shell" id="paperShell">
      <Masthead showLogo={currentPage === 1} currentPage={currentPage} />

      <main className={`newspaper-spread${currentPage >= totalPages ? " is-last-page" : ""}`} id="newspaperSpread">
        <div
          className="columns-viewport"
          id="columnsViewport"
          ref={viewportRef}
        >
          <div id="fourColumnGrid" aria-live="polite" ref={gridRef}>
            <WireframePage page={currentPage} />
          </div>
        </div>

        <PageTurnerRail
          currentPage={currentPage}
          totalPages={totalPages}
          onTurnNext={handleTurnNext}
          onGoBack={handleGoBack}
        />
      </main>

      <DefinitionModal
        entries={NEWS_ENTRIES}
        entryId={modalEntryId}
        isSaved={modalEntryId ? bookmarks.has(modalEntryId) : false}
        onToggleBookmark={handleToggleBookmark}
        onCopy={handleCopyEntry}
        onClose={() => setModalEntryId(null)}
        onSelectEntry={setModalEntryId}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
