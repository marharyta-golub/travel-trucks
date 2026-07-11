'use client';

import { useState } from 'react';
import { useCampers } from '@/hooks/useCampers';
import { CamperQueryFilters } from '@/types/camper';
import CamperCard from '@/components/CamperCard/CamperCard';
import styles from './catalog.module.css';
import Loader from '@/components/Loader/Loader';
import EmptyState from '@/components/EmptyState/EmptyState';
import FiltersSidebar from '@/components/FiltersSidebar/FiltersSidebar';

export default function CatalogPage() {
  const [filters, setFilters] = useState<CamperQueryFilters>({});
  const [resetKey, setResetKey] = useState(0);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isFetching,
    isError,
  } = useCampers(filters);

  const handleApplyFilters = (formData: FormData) => {
    const newFilters: CamperQueryFilters = {};

    formData.forEach((value, key) => {
      const trimmedValue = value.toString().trim();
      if (trimmedValue) {
        if (key === 'location') newFilters.location = trimmedValue;
        if (key === 'form') newFilters.form = trimmedValue;
        if (key === 'engine') newFilters.engine = trimmedValue;
        if (key === 'transmission') newFilters.transmission = trimmedValue;
      }
    });

    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({});
    setResetKey(prev => prev + 1);
  };

  const handleViewAll = () => {
    setFilters({});
  };

  const totalCampersCount =
    data?.pages.reduce((acc, page) => acc + page.campers.length, 0) || 0;

  const isCatalogEmpty =
    !isLoading && !isFetching && !isError && totalCampersCount === 0;

  const showLoader = isLoading || (isFetching && !isFetchingNextPage);

  return (
    <main className={styles.catalog}>
      <title>Our Campervan Fleet | TravelTrucks</title>
      <meta
        name="description"
        content="Explore our wide selection of fully-equipped campervans and trucks for rent. Find the perfect vehicle for your next adventure."
      />
      {showLoader && <Loader />}

      <div className={styles.catalog__container}>
        <aside className={styles.catalog__sidebar}>
          <FiltersSidebar
            key={resetKey}
            onApplyFilters={handleApplyFilters}
            onResetFilters={handleResetFilters}
          />
        </aside>

        <section className={styles.catalog__content}>
          {isError && <p>Oops! Something went wrong while loading the data.</p>}

          {isCatalogEmpty ? (
            <EmptyState
              onClearFilters={handleResetFilters}
              onViewAll={handleViewAll}
            />
          ) : (
            <>
              <div className={styles.catalog__list}>
                {!showLoader &&
                  data?.pages.map((page, pageIdx) => (
                    <ul key={pageIdx} className={styles.catalog__pageGroup}>
                      {page.campers.map(camper => (
                        <li key={camper.id} className={styles.catalog__item}>
                          <CamperCard camper={camper} />
                        </li>
                      ))}
                    </ul>
                  ))}
              </div>

              {hasNextPage && !showLoader && (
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
