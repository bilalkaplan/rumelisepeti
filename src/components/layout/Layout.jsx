import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Toast from '../ui/Toast';

function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="layout-shell">
      <Navbar />
      <main className="main-content">{children}</main>
      <Footer />
      <Toast />
    </div>
  );
}

export default Layout;
