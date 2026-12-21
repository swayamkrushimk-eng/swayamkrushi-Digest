import { useRef, useState } from "react";

export default function PageTurnerRail({
  currentPage,
  totalPages,
  onTurnNext,
  onGoBack,
}) {
  const [isTurning, setIsTurning] = useState(false);
  const turnBtnRef = useRef(null);

  function handleTurnClick() {
    setIsTurning(false);
    // Restart icon flip animation cleanly on the next frame
    requestAnimationFrame(() => {
      if (turnBtnRef.current) {
        void turnBtnRef.current.offsetWidth;
      }
      setIsTurning(true);
    });
    onTurnNext();
  }

  return (
    <>
      {currentPage > 1 && (
        <aside
          className="page-back-rail no-print"
          aria-label="Previous page navigation"
        >
          <button
            type="button"
            className="go-back-btn"
            id="goBackBtn"
            aria-label="Go back to previous page"
            title="Go Back"
            onClick={onGoBack}
          >
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span>GO BACK</span>
          </button>
        </aside>
      )}

      {currentPage < totalPages && (
        <aside className="page-turner-rail no-print" aria-label="Page navigation">
          <div className="rail-inner">
            <button
              ref={turnBtnRef}
              type="button"
              className={`page-turner-btn ${isTurning ? "is-turning" : ""}`}
              id="turnPageBtn"
              aria-label="Turn to next page"
              title="Turn Page"
              onClick={handleTurnClick}
              onAnimationEnd={() => setIsTurning(false)}
            >
              <svg
                viewBox="0 0 44 54"
                width="34"
                height="42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M6 3H29L39 13V51H6V3Z"
                  fill="#FFFFFF"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
                <path
                  d="M29 3V13H39"
                  fill="#EEF2F8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <line
                  x1="12"
                  y1="21"
                  x2="33"
                  y2="21"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <line
                  x1="12"
                  y1="27"
                  x2="33"
                  y2="27"
                  stroke="#8C96A6"
                  strokeWidth="1.2"
                />
                <line
                  x1="12"
                  y1="33"
                  x2="27"
                  y2="33"
                  stroke="#8C96A6"
                  strokeWidth="1.2"
                />
                <path
                  d="M16 42H29M29 42L25 38M29 42L25 46"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="rail-label">TURN PAGE</span>
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
