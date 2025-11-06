import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const styles = {
  footer: {
    backgroundColor: '#121212',
    color: '#bbb',
    padding: '40px 20px',
    fontSize: '0.9rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  footerContent: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '40px',
    justifyContent: 'space-between',
    marginBottom: '32px',
  },
  footerSection: {
    flex: '1 1 200px',
    minWidth: '180px',
  },
  footerTitle: {
    fontSize: '1.6rem',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '16px',
  },
  footerSubtitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#bbb',
    marginBottom: '12px',
  },
  footerLinks: {
    listStyle: 'none',
    paddingLeft: 0,
  },
  footerLinkItem: {
    marginBottom: '8px',
  },
  linkButton: {
    background: 'none',
    border: 'none',
    padding: 0,
    margin: 0,
    color: '#bbb',
    font: 'inherit',
    cursor: 'pointer',
    textDecoration: 'underline',
    transition: 'color 0.2s',
  },
  footerBottom: {
    borderTop: '1px solid #333',
    paddingTop: '16px',
    textAlign: 'center',
    fontSize: '0.8rem',
    color: '#555',
  },
  footerImageWrapper: {
    backgroundColor: '#e0e0d1ff',
    display: 'inline-block',
    padding: 0,
    borderRadius: '20%',
    margin: 0,
  },
  footerImage: {
    width: '120px',
    height: 'auto',
    display: 'block',
    margin: '0 auto',
    borderRadius: '20%',
  },
};

const Footer = () => {
  const navigate = useNavigate();

  const handleClick = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.color = '#ff6b35'; // Accent color on hover
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.color = '#bbb'; // Original color on leave
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.footerContent}>
          <div style={styles.footerSection}>
            <h3 style={styles.footerTitle}>Movie Guide</h3>
            <div style={styles.footerImageWrapper}>
              <img
                src={`${import.meta.env.BASE_URL}images/movie-guide-logo.png`}
                alt="Footer Image"
                style={styles.footerImage}
              />
            </div>
          </div>
          <div style={styles.footerSection}>
  <h4 style={styles.footerSubtitle}>Features</h4>
  <ul style={styles.footerLinks}>
    <li style={styles.footerLinkItem}>
      <Link to="/shows" style={styles.linkButton}>
        Track Shows
      </Link>
    </li>
    <li style={styles.footerLinkItem}>
      <Link to="/movies" style={styles.linkButton}>
        Track Movies
      </Link>
    </li>
    <li style={styles.footerLinkItem}>
      <Link to="/" style={styles.linkButton}>
        Discover New Content
      </Link>
    </li>
    <li style={styles.footerLinkItem}>
      <Link to="/" style={styles.linkButton}>
        Community Reviews
      </Link>
    </li>
  </ul>
</div>

          <div style={styles.footerSection}>
            <h4 style={styles.footerSubtitle}>Company</h4>
            <ul style={styles.footerLinks}>
              {[
                { label: 'About Us', path: '/about' },
                { label: 'Privacy Policy', path: '/privacy' },
                { label: 'Terms of Service', path: '/terms' },
                { label: 'Contact', path: '/contact' },
              ].map(({ label, path }) => (
                <li key={label} style={styles.footerLinkItem}>
                  <button
                    type="button"
                    onClick={() => handleClick(path)}
                    style={styles.linkButton}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div style={styles.footerBottom}>
          <p>&copy; 2025 MovieGuide. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
