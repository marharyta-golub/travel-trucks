'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs, Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import {
  fetchCamperById,
  fetchCamperReviews,
  CamperDetails,
  ReviewItem,
  GalleryItem,
} from '@/services/api';
import Image from 'next/image';
import { FaStar } from 'react-icons/fa6';

// Імпортуємо твої нові субкомпоненти
import BookingForm from './BookingForm/BookingForm';
import VehicleDetails from './VehicleDetails/VehicleDetails';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import styles from './CamperDetailsContent.module.css';
import ReviewsList from './ReviewsList/ReviewsList';

interface CamperDetailsContentProps {
  camperId: string;
}

export default function CamperDetailsContent({
  camperId,
}: CamperDetailsContentProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  const {
    data: camper,
    isLoading: isCamperLoading,
    isError,
  } = useQuery<CamperDetails>({
    queryKey: ['camper', camperId],
    queryFn: () => fetchCamperById(camperId),
  });

  const { data: reviews, isLoading: isReviewsLoading } = useQuery<ReviewItem[]>(
    {
      queryKey: ['camperReviews', camperId],
      queryFn: () => fetchCamperReviews(camperId),
    },
  );

  if (isCamperLoading || isReviewsLoading) {
    return (
      <div className={styles.loaderContainer}>
        <div className={styles.spinner} />
        <p>Loading camper details...</p>
      </div>
    );
  }

  if (isError || !camper) {
    return (
      <div className={styles.errorContainer}>
        <h2>Camper not found</h2>
      </div>
    );
  }

  return (
    <div className={styles.detailsPage}>
      <main className={styles.container}>
        <div className={styles.gridContainer}>
          {/* ================= ЛІВА КОЛОНКА (ГАЛЕРЕЯ) ================= */}
          <div className={styles.leftColumn}>
            <div className={styles.mainSliderWrapper}>
              <Swiper
                loop={camper.gallery && camper.gallery.length > 1}
                spaceBetween={10}
                thumbs={{
                  swiper:
                    thumbsSwiper && !thumbsSwiper.destroyed
                      ? thumbsSwiper
                      : null,
                }}
                modules={[Thumbs]}
                className={styles.mainSwiper}>
                {camper.gallery?.map((img: GalleryItem, idx: number) => (
                  <SwiperSlide key={img.id || idx}>
                    <div className={styles.mainImageContainer}>
                      <Image
                        src={img.original}
                        alt={camper.name}
                        fill
                        className={styles.galleryMainImage}
                        priority={idx === 0}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className={styles.thumbsSliderWrapper}>
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={12}
                slidesPerView={4}
                freeMode={true}
                watchSlidesProgress={true}
                modules={[Thumbs]}
                className={styles.thumbsSwiper}>
                {camper.gallery?.map((img: GalleryItem, idx: number) => (
                  <SwiperSlide key={img.id || idx}>
                    <div className={styles.thumbImageContainer}>
                      <Image
                        src={img.thumb}
                        alt="Thumbnail"
                        fill
                        className={styles.galleryThumbImage}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* ================= ПРАВА КОЛОНКА (ОПИС + ДЕТАЛІ) ================= */}
          <div className={styles.rightColumn}>
            {/* 🌟 НОВА СІРА КАРТКА ДЛЯ ОСНОВНОЇ ІНФОРМАЦІЇ */}
            <div className={styles.infoCard}>
              <h1 className={styles.title}>{camper.name}</h1>
              <div className={styles.metaRow}>
                <div className={styles.ratingInfo}>
                  <FaStar className={styles.starIconActive} />
                  <span className={styles.ratingText}>
                    {camper.rating} ({camper.totalReviews} Reviews)
                  </span>
                </div>
                <div className={styles.locationInfo}>
                  <Image src="/map.svg" alt="Location" width={16} height={16} />
                  <span>{camper.location}</span>
                </div>
              </div>
              <p className={styles.price}>€{Math.round(camper.price)}</p>
              <p className={styles.description}>{camper.description}</p>
            </div>

            {/* Характеристики автомобіля (вони вже мають свою сіру плашку всередині VehicleDetails) */}
            <VehicleDetails
              transmission={camper.transmission}
              engine={camper.engine}
              AC={camper.AC}
              kitchen={camper.kitchen}
              radio={camper.radio}
              TV={camper.TV}
              form={camper.form}
              length={camper.length}
              width={camper.width}
              height={camper.height}
              tank={camper.tank}
              consumption={camper.consumption}
            />
          </div>
        </div>

        {/* ================= 🌟 НИЖНЯ НЕЗАЛЕЖНА СЕКЦІЯ (ВІДГУКИ ТА ФОРМА ПОРУЧ) ================= */}
        <div className={styles.reviewsAndFormContainer}>
          {/* Блок Reviews */}
          <div className={styles.reviewsBlock}>
            <h3 className={styles.reviewsSectionTitle}>Reviews</h3>
            <ReviewsList reviews={reviews || []} />
          </div>

          {/* Блок форми */}
          <div className={styles.bookingBlock}>
            <BookingForm camperId={camper.id} />
          </div>
        </div>
      </main>
    </div>
  );
}
