import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ScrollToTop from '../ScrollToTop';
import ToastContainer from '../Toast';
import styles from './Layout.module.scss';

/** Main layout wrapper with navbar, footer, and toast container */
export default function Layout() {
  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
      <ToastContainer />
    </div>
  );
}
