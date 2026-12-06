import { Link, NavLink } from 'react-router-dom';

const items = [
  { to: '/', label: 'Main' },
  { to: '/story', label: 'Story', featured: true },
  { to: '/details', label: 'Details' },
];

export default function ProgressNav({ back }) {
  return (
    <header className="topbar">
      <Link to={back} className="text-link">← Back</Link>
      <nav aria-label="Exhibition sections">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `menu-link${item.featured ? ' menu-link--featured' : ''}${isActive ? ' active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
