import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <h1>TravelTrucks</h1>
      <p>Вантажівки вашої мрії</p>
    </main>
  );
}