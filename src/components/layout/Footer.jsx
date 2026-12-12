import { Link } from 'react-router-dom';
import { FiGithub, FiInstagram, FiLinkedin } from 'react-icons/fi';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>RumeliSepeti</h4>
            <p>Online restoran menüsü ve sipariş platformu.</p>
            <p>Silivri, İstanbul · Her gün 10:00 – 23:30</p>
          </div>

          <div>
            <h4>Sayfalar</h4>
            <ul>
              <li>
                <Link to="/">Ana Sayfa</Link>
              </li>
              <li>
                <Link to="/menu">Menü</Link>
              </li>
              <li>
                <Link to="/sepet">Sepetim</Link>
              </li>
              <li>
                <Link to="/siparislerim">Siparişlerim</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Bağlantılar</h4>
            <div className="footer-social-row">
              <a
                href="https://github.com/bilalkaplan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FiGithub size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/bilal-kaplan/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={18} />
              </a>
              <a
                href="https://www.instagram.com/bilalkapl4n/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FiInstagram size={18} />
              </a>
            </div>
            <p style={{ marginTop: '12px' }}>bilalkapl4n@gmail.com</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {CURRENT_YEAR} RumeliSepeti</span>
          <span>Silivri / İstanbul</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
