import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';

/** Site footer with links and copyright */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>🎬 CineVault</span>
          <p className={styles.tagline}>
            Discover, favorite, and collect the best movies from around the world.
          </p>
        </div>

        <div className={styles.links}>
          <div className={styles.column}>
            <h3 className={styles.heading}>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/search">Search</Link>
            <Link to="/favorites">Favorites</Link>
            <Link to="/basket">Basket</Link>
          </div>

          <div className={styles.column}>
            <h3 className={styles.heading}>Connect</h3>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="mailto:contact@cinevault.app">Contact</a>
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Powered by TMDB
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>&copy; {year} CineVault. All rights reserved.</p>
      </div>
    </footer>
  );
}
