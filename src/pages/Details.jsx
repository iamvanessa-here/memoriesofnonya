import Artwork from '../components/Artwork.jsx';
import PageTitle from '../components/PageTitle.jsx';
import ProgressNav from '../components/ProgressNav.jsx';
import Reveal from '../components/Reveal.jsx';
import StoryButton from '../components/StoryButton.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { details } from '../data/details.js';

export default function Details() {
  useDocumentTitle('Visual Details');
  return (
    <div className="inner-page">
      <ProgressNav back="/story" />
      <PageTitle kicker="A little Guidebook" title="Visual Details" />

      <div className="details">
        {details.map((detail) => (
          <Reveal as="section" key={detail.name} className="detail">
            <div className="detail__image">
              <Artwork file={detail.image} alt={detail.name} label={detail.name} square />
            </div>
            <div className="detail__text">
              <h2>{detail.name}</h2>
              <p>{detail.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <StoryButton to="/story">Back to the Story</StoryButton>
    </div>
  );
}
