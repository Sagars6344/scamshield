import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';

export default function NotFound() {
  return (
    <section className="page-section">
      <div className="container not-found">
        <span className="empty-orb"><Icon name="search" size={34} /></span>
        <h1>Page not found</h1>
        <p>This page does not exist or was moved.</p>
        <Link to="/" className="btn btn-primary btn-lg">Back to home</Link>
      </div>
    </section>
  );
}
