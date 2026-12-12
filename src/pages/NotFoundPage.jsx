import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="empty-state-box">
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '3.6rem',
              fontWeight: 700,
              color: 'var(--accent-primary)',
              lineHeight: 1,
              marginBottom: '12px',
            }}
          >
            404
          </div>
          <h2>Sayfa Bulunamadı</h2>
          <p>Aradığınız sayfa taşınmış veya mevcut değil. Ana sayfaya ya da menüye dönebilirsiniz.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary">
              Ana Sayfa
            </Link>
            <Link to="/menu" className="btn btn-secondary">
              Menüye Git
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
