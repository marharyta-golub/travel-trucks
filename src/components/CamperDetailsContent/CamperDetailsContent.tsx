'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs } from 'swiper/modules';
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

import BookingForm from './BookingForm/BookingForm';
import VehicleDetails from './VehicleDetails/VehicleDetails';
import Loader from '@/components/Loader/Loader';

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
    return <Loader />;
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
          <div className={styles.leftColumn}>
            <div className={styles.mainSliderWrapper}>
              <Swiper
                loop={false}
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
                        width={638}
                        height={505}
                        className={styles.galleryMainImage}
                        priority={idx === 0}
                        loading="eager"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className={styles.thumbsSliderWrapper}>
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={32}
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
                        width={135}
                        height={144}
                        className={styles.galleryThumbImage}
                        loading="eager"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          <div className={styles.rightColumn}>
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
                  <span>
                    {camper.location
                      ? camper.location.split(', ').reverse().join(', ')
                      : 'Unknown Location'}
                  </span>
                </div>
              </div>
              <p className={styles.price}>€{Math.round(camper.price)}</p>
              <p className={styles.description}>{camper.description}</p>
            </div>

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
        <div className={styles.reviewsAndFormContainer}>
          <div className={styles.reviewsBlock}>
            <h3 className={styles.reviewsSectionTitle}>Reviews</h3>
            <ReviewsList reviews={reviews || []} />
          </div>
          <div className={styles.bookingBlock}>
            <BookingForm camperId={camper.id} />
          </div>
        </div>
      </main>
    </div>
  );
}
