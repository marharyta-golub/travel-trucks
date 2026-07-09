'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <Link href="/" className={styles.header__logo}>
          <Image
            src="/logo.svg"
            alt="TravelTrucks Logo"
            width={136}
            height={16}
            priority
          />
        </Link>

        <nav className={styles.header__nav}>
          <Link
            href="/"
            className={`${styles.header__link} ${pathname === '/' ? styles.header__link_active : ''}`}>
            Home
          </Link>
          <Link
            href="/catalog"
            className={`${styles.header__link} ${pathname.startsWith('/catalog') ? styles.header__link_active : ''}`}>
            Catalog
          </Link>
        </nav>
      </div>
    </header>
  );
}
