import { useState } from 'react';
import { Divider } from './Ornaments.jsx';

// Shows the whole image at its original aspect ratio (never cropped).
// Until the file exists in public/images/, a labelled placeholder appears.
export default function Artwork({ file, alt, label, square = false, eager = false }) {
  const [missing, setMissing] = useState(false);

  return (
    <figure className="artwork">
      {missing ? (
        <div className={`placeholder${square ? ' placeholder--square' : ''}`}>
          <Divider />
          <span className="placeholder__label">{label}</span>
          <span className="eyebrow">{file}</span>
        </div>
      ) : (
        <img
          src={`${import.meta.env.BASE_URL}images/${file}`}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setMissing(true)}
        />
      )}
    </figure>
  );
}
