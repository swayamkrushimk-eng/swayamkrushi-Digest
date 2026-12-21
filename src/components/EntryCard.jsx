import { formatDateDisplay, splitWithWordHighlight } from "../utils/formatters";

function HighlightedExample({ sentence, word }) {
  const segments = splitWithWordHighlight(sentence, word);
  return (
    <>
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
    </>
  );
}

export default function EntryCard({
  entry,
  heroEntry,
  variant = "standard",
  className = "",
  isSaved,
  onToggleBookmark,
  onOpenModal,
}) {
  const imageSrc = entry.image ? `/${entry.image}` : "";
  const extraClass = className ? ` ${className}` : "";

  const metaRow = (
    <div className="card-meta-row">
      <div className="card-meta-left">
        <span className="card-category">{entry.category}</span>
        <span className="card-date">{formatDateDisplay(entry.date)}</span>
      </div>
      <button
        type="button"
        className={`bookmark-btn ${isSaved ? "saved" : ""}`}
        aria-label={`${isSaved ? "Remove bookmark for " : "Bookmark "}${entry.word}`}
        aria-pressed={isSaved}
        title={isSaved ? "Remove from Saved" : "Bookmark this word"}
        onClick={(e) => {
          e.stopPropagation();
          onToggleBookmark(entry.id);
        }}
      >
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
        </svg>
      </button>
    </div>
  );

  const details = (
    <>
      <div className="card-word-box">
        <button
          type="button"
          className="card-word-trigger"
          title="Click for complete definition"
          onClick={() => onOpenModal(entry.id)}
        >
          {entry.word}
        </button>
        <span className="card-pos">
          {entry.partOfSpeech} &bull; {entry.phonetic}
        </span>
      </div>

      <p className="card-detail-block">
        <span className="field-label">Meaning:</span>
        {entry.englishMeaning}
      </p>

      <p className="card-detail-block card-telugu">
        <span className="field-label">Telugu:</span>
        {entry.teluguMeaning}
      </p>

      <p className="card-example">
        <HighlightedExample sentence={entry.example} word={entry.word} />
      </p>

      <div className="card-lex-row">
        <div>
          <strong>Synonyms:</strong> {entry.synonyms.join(", ")}
        </div>
        <div>
          <strong>Antonyms:</strong> {entry.antonyms.join(", ")}
        </div>
      </div>

      <div className="card-footer-action">
        <button
          type="button"
          className="card-read-more"
          onClick={() => onOpenModal(entry.id)}
        >
          Full Definition &rarr;
        </button>
      </div>
    </>
  );

  if (variant === "blank") {
    return (
      <article
        className={`dict-card dict-card-blank${extraClass}`}
        data-entry-id={entry.id}
        aria-hidden="true"
      />
    );
  }

  if (variant === "merged") {
    const mediaEntry = heroEntry || entry;
    const mediaSrc = mediaEntry.image ? `/${mediaEntry.image}` : "";
    return (
      <article
        className={`dict-card dict-card-merged${extraClass}`}
        data-entry-id={entry.id}
      >
        {mediaEntry.image && (
          <div className="merged-media">
            <button
              type="button"
              className="card-image-only-btn"
              aria-label={`View full definition for ${mediaEntry.word}: ${mediaEntry.headline}`}
              onClick={() => onOpenModal(mediaEntry.id)}
            >
              <img
                src={mediaSrc}
                alt={mediaEntry.imageCaption || mediaEntry.headline}
                className="card-image-full"
                loading="lazy"
              />
            </button>
          </div>
        )}
        <div className="merged-body">
          {metaRow}
          <h2 className="card-headline">{entry.headline}</h2>
          {Array.isArray(entry.story) && entry.story.length > 0 ? (
            <div className="merged-story">
              {entry.story.map((paragraph, i) => (
                <p
                  key={`${entry.id}-p-${i}`}
                  className={i === 0 ? "story-paragraph story-dropcap" : "story-paragraph"}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ) : (
            <div className="merged-dict-section">{details}</div>
          )}
        </div>
      </article>
    );
  }

  if (variant === "image-only") {
    return (
      <article
        className="dict-card dict-card-image-only"
        data-entry-id={entry.id}
      >
        {entry.image && (
          <button
            type="button"
            className="card-image-only-btn"
            aria-label={`View full definition for ${entry.word}: ${entry.headline}`}
            onClick={() => onOpenModal(entry.id)}
          >
            <img
              src={imageSrc}
              alt={entry.imageCaption || entry.headline}
              className="card-image-full"
              loading="lazy"
            />
          </button>
        )}
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article
        className="dict-card dict-card-horizontal"
        data-entry-id={entry.id}
      >
        {metaRow}
        <div className="horiz-body">
          <div className="horiz-text">
            <h2 className="card-headline">{entry.headline}</h2>
            {details}
          </div>
          {entry.image && (
            <figure className="horiz-thumb">
              <img
                src={imageSrc}
                alt={entry.imageCaption || entry.headline}
                loading="lazy"
              />
            </figure>
          )}
        </div>
      </article>
    );
  }

  return (
    <article
      className={`dict-card dict-card-${variant}${extraClass}`}
      data-entry-id={entry.id}
    >
      {metaRow}
      <h2 className="card-headline">{entry.headline}</h2>
      {entry.image && (
        <figure className="card-figure">
          <img
            src={imageSrc}
            alt={entry.imageCaption || entry.headline}
            className="card-image"
            loading="lazy"
          />
          {entry.imageCaption && (
            <figcaption className="card-figcaption">
              {entry.imageCaption}
            </figcaption>
          )}
        </figure>
      )}
      {details}
    </article>
  );
}
