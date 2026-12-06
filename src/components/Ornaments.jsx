import ornamentTop from '../assets/ornament-top.webp';
import ornamentBottom from '../assets/ornament-bottom.webp';

// The Art Nouveau whiplash ornament. "bottom" is the mirrored half.
export function Ornament({ side = 'top', className = '' }) {
  return (
    <img
      className={`ornament ${className}`}
      src={side === 'top' ? ornamentTop : ornamentBottom}
      alt=""
    />
  );
}

export function Divider() {
  return <Ornament className="divider" />;
}
