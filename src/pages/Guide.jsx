import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';
import ProgressNav from '../components/ProgressNav.jsx';
import Reveal from '../components/Reveal.jsx';
import StoryButton from '../components/StoryButton.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { chapters } from '../data/chapters.js';

const steps = [
  ['i.', 'Slide', "Try to pull the tab on each of the five panels to explore the illustration and reveal another part of Queeny's story."],
  ['ii.', 'Discover', 'Five panels, five chapters. Each one portrays a different phase of her life.'],
  ['iii.', 'Explore the Story', 'Follow the panels and discover the stories, experiences, and cultural details behind each illustration through our accompanying guide.'],
];

export default function Guide() {
  useDocumentTitle('Exhibition Guide');
  return (
    <div className="inner-page">
      <ProgressNav back="/" />
      <PageTitle kicker="A little Guidebook" title="The Exhibition Guide" />

      <Reveal className="slider-demo">
        <div className="panels">
          {chapters.map((chapter, index) => (
            <div key={chapter.slug} className={`panel${index === 2 ? ' panel--moving' : ''}`}>
              <Link to={`/story/${chapter.slug}`} aria-label={`Chapter ${chapter.numeral}: ${chapter.title}`}>
                {chapter.numeral}
              </Link>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="ol" className="steps">
        {steps.map(([number, heading, text]) => (
          <li key={heading}>
            <span className="steps__number" aria-hidden="true">{number}</span>
            <h2>{heading}</h2>
            <p>{text}</p>
          </li>
        ))}
      </Reveal>

      <StoryButton to={`/story/${chapters[0].slug}`}>Continue</StoryButton>
    </div>
  );
}
