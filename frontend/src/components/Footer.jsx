import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>
              Paste a job offer, message or link and see the scam signals in plain language, before
              you reply, click or pay.
            </p>
          </div>

          <div>
            <h4>Product</h4>
            <Link to="/scanner">Scanner</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/learn">Learn centre</Link>
          </div>

          <div>
            <h4>Checks</h4>
            <Link to="/scanner">Job offers</Link>
            <Link to="/scanner">SMS and email</Link>
            <Link to="/scanner">Links</Link>
          </div>

          <div className="help-box">
            <h4>Been scammed?</h4>
            <p>
              <Icon name="phone" size={16} /> Call <strong>1930</strong>, the national cyber crime
              helpline.
            </p>
            <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer noopener">
              cybercrime.gov.in
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ScamShield. Final year project.</span>
          <span>An automated check is a guide, not a guarantee.</span>
        </div>
      </div>
    </footer>
  );
}
