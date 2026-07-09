import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        {/* Логотип, який веде на головну */}
        <Link href="/" className={styles.header__logo}>
          Travel<span className={styles.header__logo_dark}>Trucks</span>
        </Link>

        {/* Навігація */}
        <nav className={styles.header__nav}>
          <Link href="/" className={styles.header__link}>
            Home
          </Link>
          <Link href="/catalog" className={styles.header__link}>
            Catalog
          </Link>
        </nav>
      </div>
    </header>
  );
}
