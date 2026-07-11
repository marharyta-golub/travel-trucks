'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaStar } from 'react-icons/fa6';
import { Camper } from '@/types/camper';
import styles from './CamperCard.module.css';

interface CamperCardProps {
  camper: Camper;
}

export default function CamperCard({ camper }: CamperCardProps) {
  const formatForm = (form: string) => {
    if (!form) return '';
    if (form === 'panel_van') return 'Panel Van';
    if (form === 'semi_integrated') return 'Semi Integrated';
    return form.charAt(0).toUpperCase() + form.slice(1);
  };

  return (
    <article className={styles.card}>
      <div className={styles.card__imageWrapper}>
        <Image
          src={camper.coverImage}
          alt={camper.name}
          fill
          className={styles.card__image}
          sizes="290px"
          priority
        />
      </div>

      <div className={styles.card__content}>
        <div className={styles.card__mainInfo}>
          <div className={styles.card__titleRow}>
            <h2 className={styles.card__name}>{camper.name}</h2>
            <span className={styles.card__price}>
              €{Math.round(camper.price)}
            </span>
          </div>

          <div className={styles.card__metaRow}>
            <div className={styles.card__rating}>
              <FaStar className={styles.card__starIcon} aria-hidden="true" />
              <span>
                {camper.rating} ({camper.totalReviews} Reviews)
              </span>
            </div>
            <div className={styles.card__location}>
              <Image
                src="/map.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
              <span>
                {camper.location
                  ? camper.location.split(', ').reverse().join(', ')
                  : 'Unknown Location'}
              </span>
            </div>
          </div>
        </div>

        <p className={styles.card__description}>{camper.description}</p>
        <ul className={styles.card__badges}>
          <li className={styles.badge}>
            <Image
              src="/fuel.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
            <span>
              {camper.engine.charAt(0).toUpperCase() + camper.engine.slice(1)}
            </span>
          </li>

          <li className={styles.badge}>
            <Image
              src="/transmission.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
            <span>
              {camper.transmission.charAt(0).toUpperCase() +
                camper.transmission.slice(1)}
            </span>
          </li>

          <li className={styles.badge}>
            <Image
              src="/van.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
            <span>{formatForm(camper.form)}</span>
          </li>
        </ul>

        <Link
          href={`/catalog/${camper.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.card__button}>
          Show more
        </Link>
      </div>
    </article>
  );
}
