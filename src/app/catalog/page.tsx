'use client';

import { useState } from 'react';
import { useCampers } from '@/hooks/useCampers';
import { CamperQueryFilters } from '@/types/camper';
import CamperCard from '@/components/CamperCard/CamperCard';
import styles from './catalog.module.css';
import Loader from '@/components/Loader/Loader';
import EmptyState from '@/components/EmptyState/EmptyState';

export default function CatalogPage() {
  //   const [filters, setFilters] = useState<CamperQueryFilters>({});
  const [filters, setFilters] = useState<CamperQueryFilters>({
    location: 'NonExistentCity123',
  });
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useCampers(filters);

  // 1. Функція для повного скидання фільтрів
  const handleClearFilters = () => {
    setFilters({}); // Повертаємо початковий порожній стан
  };

  // 2. Рахуємо загальну кількість кемперів на всіх завантажених сторінках
  const totalCampersCount =
    data?.pages.reduce((acc, page) => acc + page.campers.length, 0) || 0;

  // 3. Визначаємо, чи список порожній (коли завантаження завершилось, помилки немає, а кемперів 0)
  const isCatalogEmpty = !isLoading && !isError && totalCampersCount === 0;

  return (
    <main className={styles.catalog}>
      {isLoading && <Loader />}

      <div className={styles.catalog__container}>
        {/* ЛІВА ЧАСТИНА: Панель фільтрів */}
        <aside className={styles.catalog__sidebar}>
          <div className={styles.temporary_box}>Введення локації & Фільтри</div>
        </aside>

        {/* ПРАВА ЧАСТИНА: Список карток або Empty State */}
        <section className={styles.catalog__content}>
          {isError && <p>Ой, щось пішло не так при завантаженні даних.</p>}

          {/* 🌟 УМОВА: Якщо нічого не знайдено — показуємо EmptyState, інакше — список кемперів */}
          {isCatalogEmpty ? (
            <EmptyState onClearFilters={handleClearFilters} />
          ) : (
            <>
              <div className={styles.catalog__list}>
                {/* Рендеримо сторінки, які приходять від useInfiniteQuery */}
                {!isLoading &&
                  data?.pages.map((page, pageIdx) => (
                    <div key={pageIdx} className={styles.catalog__pageGroup}>
                      {page.campers.map(camper => (
                        <CamperCard key={camper.id} camper={camper} />
                      ))}
                    </div>
                  ))}
              </div>

              {/* Кнопка "Load more" показується лише коли є наступна сторінка і каталог не порожній */}
              {hasNextPage && (
                <button
                  onClick={() => fetchNextPage()}
                  disabled={isFetchingNextPage}
                  className={styles.catalog__loadMore}>
                  {isFetchingNextPage ? 'Завантаження...' : 'Load more'}
                </button>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
