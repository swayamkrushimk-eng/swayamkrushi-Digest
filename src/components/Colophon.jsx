export default function Colophon({ currentPage, totalPages, isSpread = false }) {
  return (
    <footer className="colophon">
      <div className="colophon-left">
        <span>
          <strong>SK DIGEST</strong> &bull; News Dictionary &bull; Value Edition
        </span>
      </div>
      <div className="colophon-center">
        <span>Volume I &bull; OCT 2026 – DEC 2026</span>
      </div>
      <div className="colophon-right">
        <span id="footerPageLabel">
          {isSpread
            ? `Pages 2–3 of ${totalPages}`
            : `Page ${currentPage} of ${totalPages}`}
        </span>
      </div>
    </footer>
  );
}
