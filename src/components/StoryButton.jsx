import { Link } from 'react-router-dom';

export default function StoryButton({ to, children, outline = false }) {
  return (
    <Link to={to} className={`button${outline ? ' button--outline' : ''}`}>
      {children} <span className="button__arrow" aria-hidden="true">→</span>
    </Link>
  );
}
