import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.hero__container}>
          <div className={styles.hero__content}>
            <h1 className={styles.hero__title}>Campers of your dreams</h1>
            <p className={styles.hero__subtitle}>
              You can find everything you want in our catalog
            </p>
            <Link href="/catalog" className={styles.hero__button}>
              View Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
