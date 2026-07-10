'use client';

import Image from 'next/image';
import styles from './EmptyState.module.css';

interface EmptyStateProps {
  onClearFilters: () => void;
  onViewAll: () => void; // 🌟 Додаємо новий чіткий пропс для другої кнопки
}

export default function EmptyState({
  onClearFilters,
  onViewAll,
}: EmptyStateProps) {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyState__imageWrapper}>
        <Image
          src="/empty-camper.svg"
          alt="No campers found"
          width={488}
          height={463}
          priority
        />
      </div>

      <h2 className={styles.emptyState__title}>No campers found</h2>
      <p className={styles.emptyState__text}>
        We couldn`t find any campers that match your filters.
        <br />
        Try adjusting your search or clearing some filters.
      </p>

      <div className={styles.emptyState__actions}>
        {/* Перша кнопка: Повністю зносить фільтри */}
        <button
          onClick={onClearFilters}
          className={`${styles.btn} ${styles.btn__clear}`}>
          <Image src="/close.svg" alt="Clear filters" width={24} height={24} />
          <span>Clear filters</span>
        </button>

        {/* Друга кнопка: 🌟 Тепер викликає onViewAll і не чіпає поточний стан форми */}
        <button
          onClick={onViewAll}
          className={`${styles.btn} ${styles.btn__viewAll}`}>
          View all campers
        </button>
      </div>
    </div>
  );
}
