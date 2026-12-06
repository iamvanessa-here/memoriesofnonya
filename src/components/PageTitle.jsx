import { Divider } from './Ornaments.jsx';

export default function PageTitle({ kicker, title }) {
  return (
    <div className="page-title">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      <Divider />
    </div>
  );
}
