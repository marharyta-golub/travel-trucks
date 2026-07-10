'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useCampers } from '@/hooks/useCampers';
import { CamperQueryFilters } from '@/types/camper';
import CamperCard from '@/components/CamperCard/CamperCard';
import styles from './catalog.module.css';
import Loader from '@/components/Loader/Loader';
import EmptyState from '@/components/EmptyState/EmptyState';
import FiltersSidebar from '@/components/FiltersSidebar/FiltersSidebar';

export default function CatalogPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 1. Формуємо об'єкт фільтрів прямо з URL на кожному рендері (без useState та useEffect!)
  const filters: CamperQueryFilters = {};

  const location = searchParams.get('location');
  const form = searchParams.get('form');
  const engine = searchParams.get('engine');
  const transmission = searchParams.get('transmission');

  if (location) filters.location = location;
  if (form) filters.form = form;
  if (engine) filters.engine = engine;
  if (transmission) filters.transmission = transmission;

  // 2. Передаємо цей чистий об'єкт у хук
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useCampers(filters);

  // Далі йдуть функції handleApplyFilters та handleResetFilters без змін...

  const handleApplyFilters = (formData: FormData) => {
    const params = new URLSearchParams();

    formData.forEach((value, key) => {
      const trimmedValue = value.toString().trim();
      if (trimmedValue) {
        let formattedValue = trimmedValue;

        if (key === 'form') {
          // Чітко мапимо під масив зі Swagger:
          if (trimmedValue === 'Panel Van') formattedValue = 'panel_van';
          else if (trimmedValue === 'Semi Integrated')
            formattedValue = 'semi_integrated';
          else formattedValue = trimmedValue.toLowerCase();
        }

        if (key === 'engine' || key === 'transmission') {
          formattedValue = trimmedValue.toLowerCase();
        }

        params.set(key, formattedValue);
      }
    });

    router.push(
      params.toString() ? `${pathname}?${params.toString()}` : pathname,
      { scroll: false },
    );
  };

  // 3. Логіка повного скидання фільтрів (Кнопка Clear)
  const handleResetFilters = () => {
    router.push(pathname, { scroll: false });
  };

  // Рахуємо загальну кількість кемперів на всіх завантажених сторінках
  const totalCampersCount =
    data?.pages.reduce((acc, page) => acc + page.campers.length, 0) || 0;
  const isCatalogEmpty = !isLoading && !isError && totalCampersCount === 0;

  return (
    <main className={styles.catalog}>
      {isLoading && <Loader />}

      <div className={styles.catalog__container}>
        {/* ЛІВА ЧАСТИНА: Панель фільтрів (Підключили твій новий компонент) */}
        <aside className={styles.catalog__sidebar}>
          <FiltersSidebar
            onApplyFilters={handleApplyFilters}
            onResetFilters={handleResetFilters}
          />
        </aside>

        {/* ПРАВА ЧАСТИНА: Список карток або Empty State */}
        <section className={styles.catalog__content}>
          {isError && <p>Oops! Something went wrong while loading the data.</p>}

          {isCatalogEmpty ? (
            <EmptyState
              // Кнопка 1 (Clear filters): веде на чистий URL і повністю перезавантажує сторінку (це точно скине форму)
              onClearFilters={() => {
                window.location.href = pathname;
              }}
              // Кнопка 2 (View all campers): просто чистить URL, картки завантажуються всі, а форму ми не чіпаємо
              onViewAll={() => {
                router.push(pathname, { scroll: false });
              }}
            />
          ) : (
            <>
              <div className={styles.catalog__list}>
                {!isLoading &&
                  data?.pages.map((page, pageIdx) => (
                    <div key={pageIdx} className={styles.catalog__pageGroup}>
                      {page.campers.map(camper => (
                        <CamperCard key={camper.id} camper={camper} />
                      ))}
                    </div>
                  ))}
              </div>

              {hasNextPage && (
                <button
                  onClick={() => fetchNextPage()}
                  disabled={isFetchingNextPage}
                  className={styles.catalog__loadMore}>
                  {isFetchingNextPage ? 'Loading...' : 'Load more'}
                </button>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
