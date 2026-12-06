import { Ornament } from '../components/Ornaments.jsx';
import StoryButton from '../components/StoryButton.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

export default function Cover() {
  useDocumentTitle();
  return (
    <div className="cover">
      <p className="project-info">
        Jennifer<br />01023230026<br />Final Project
      </p>

      <div className="cover__title">
        <Ornament side="top" className="cover__ornament" />
        <h1>
          Memories <span className="cover__small">of a</span> Nonya
        </h1>
        <Ornament side="bottom" className="cover__ornament" />
        <p className="cover__subtitle">
          <span>A Visual Journey of Tjong A Fie&apos;s</span>{' '}
          <span>Daughter: Queeny</span>
        </p>
      </div>

      <p className="cover__intro">
        Memories of a Nonya is an autobiography by Queeny Chang that recounts her life within the
        Peranakan community. Through five illustrations, this project visualizes selected experiences
        from her life, from her childhood to the loss of her father. Each panel portrays a distinct
        phase of her life, while together they reveal the interconnected experiences that shaped her
        journey and identity.
      </p>

      <StoryButton to="/guide">Begin the Story</StoryButton>
    </div>
  );
}
