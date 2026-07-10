import { FaStar } from 'react-icons/fa6';
import { ReviewItem } from '@/services/api';
import styles from './ReviewsList.module.css';

interface ReviewsListProps {
  reviews: ReviewItem[];
}

export default function ReviewsList({ reviews }: ReviewsListProps) {
  return (
    <div className={styles.reviewsContainer}>
      {reviews.map(review => (
        <div key={review.id} className={styles.reviewCard}>
          {/* Шапка відгуку: аватарка + ім'я + зірки */}
          <div className={styles.reviewHeader}>
            <div className={styles.avatar}>
              {review.reviewer_name.charAt(0).toUpperCase()}
            </div>
            <div className={styles.reviewerInfo}>
              <h4 className={styles.reviewerName}>{review.reviewer_name}</h4>
              <div className={styles.reviewerStars}>
                {Array.from({ length: 5 }, (_, index) => (
                  <FaStar
                    key={index}
                    className={
                      index < review.reviewer_rating
                        ? styles.starIconActive
                        : styles.starIconEmpty
                    }
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Текст відгуку */}
          <p className={styles.reviewComment}>{review.comment}</p>
        </div>
      ))}
    </div>
  );
}
