import { useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Artwork from '../components/Artwork.jsx';
import ProgressNav from '../components/ProgressNav.jsx';
import StoryButton from '../components/StoryButton.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useTextSize from '../hooks/useTextSize.js';
import { chapters } from '../data/chapters.js';

// One reusable page for all five chapters.
export default function Chapter() {
  const { slug } = useParams();
  const index = chapters.findIndex((chapter) => chapter.slug === slug);
  const chapter = chapters[index];
  const dialog = useRef(null);
  const text = useTextSize();
  useDocumentTitle(chapter?.title);

  if (!chapter) return <Navigate to="/story" replace />;

  const previous = chapters[index - 1];
  const next = chapters[index + 1];
  const pad = (n) => String(n).padStart(2, '0');
  const art = {
    file: chapter.image,
    alt: `Illustration: ${chapter.title}`,
    label: `Illustration ${chapter.numeral}`,
    eager: true,
  };
  const openArtwork = () => dialog.current.showModal();

  return (
    <div className="chapter-screen">
      <article className="chapter">
        <div className="hero">
          <button type="button" className="hero__art" onClick={openArtwork} aria-label={`View the full artwork: ${chapter.title}`}>
            <Artwork {...art} />
          </button>
          <ProgressNav back="/guide" />
          <div className="hero__caption">
            <h1>{chapter.title}</h1>
            <p>
              <strong>Chapter {chapter.numeral}</strong>
              <span>{pad(index + 1)} / {pad(chapters.length)}</span>
            </p>
          </div>
        </div>

        <div className="sheet">
          <div className="sheet__actions">
            <button type="button" className="card-button" onClick={openArtwork}>
              View Artwork <span aria-hidden="true">⤢</span>
            </button>
            <Link to="/details" className="card-button">
              Visual Details <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="sheet__heading">
            <h2>About</h2>
            <div className="text-size" role="group" aria-label="Text size">
              <button type="button" onClick={text.smaller} disabled={text.isSmallest} aria-label="Smaller text">−</button>
              <span aria-hidden="true">aA</span>
              <button type="button" onClick={text.larger} disabled={text.isLargest} aria-label="Larger text">+</button>
            </div>
          </div>
          <p className="sheet__text" style={{ fontSize: text.size }}>{chapter.overview}</p>

          <nav className="chapter__nav" aria-label="Chapter navigation">
            {previous && (
              <Link to={`/story/${previous.slug}`} className="chapter-link chapter-link--previous">
                <span className="chapter-link__arrow" aria-hidden="true">←</span>
                <span>
                  <span className="eyebrow">Previous Chapter</span>
                  <span className="chapter-link__title">{previous.title}</span>
                </span>
              </Link>
            )}
            {next && (
              <Link to={`/story/${next.slug}`} className="chapter-link chapter-link--next">
                <span>
                  <span className="eyebrow">Next Chapter</span>
                  <span className="chapter-link__title">{next.title}</span>
                </span>
                <span className="chapter-link__arrow" aria-hidden="true">→</span>
              </Link>
            )}
          </nav>

          {!next && (
            <div className="chapter__end">
              <StoryButton to="/details">Explore the Visual Details</StoryButton>
            </div>
          )}
        </div>
      </article>

      {/* Full artwork. Closes with the button, the Esc key, or a tap anywhere. */}
      <dialog ref={dialog} className="lightbox" aria-label={art.alt} onClick={() => dialog.current.close()}>
        <button type="button" className="lightbox__close">Close ✕</button>
        <Artwork {...art} />
      </dialog>
    </div>
  );
}
