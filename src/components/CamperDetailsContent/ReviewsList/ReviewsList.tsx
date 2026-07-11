import { FaStar } from 'react-icons/fa6';
import { ReviewItem } from '@/services/api';
import styles from './ReviewsList.module.css';

interface ReviewsListProps {
  reviews: ReviewItem[];
}

export default function ReviewsList({ reviews }: ReviewsListProps) {
  return (
    <ul className={styles.reviewsContainer}>
      {reviews.map(review => (
        <li key={review.id}>
          <article className={styles.reviewCard}>
            <div className={styles.reviewHeader}>
              <div className={styles.avatar} aria-hidden="true">
                {review.reviewer_name.charAt(0).toUpperCase()}
              </div>
              <div className={styles.reviewerInfo}>
                <h4 className={styles.reviewerName}>{review.reviewer_name}</h4>
                <div
                  className={styles.reviewerStars}
                  aria-label={`Rating: ${review.reviewer_rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <FaStar
                      key={index}
                      aria-hidden="true"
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
            <p className={styles.reviewComment}>{review.comment}</p>
          </article>
        </li>
      ))}
    </ul>
  );
}
