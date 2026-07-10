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
    if (form === 'panelVan') return 'Panel Van';
    if (form === 'semiIntegrated') return 'Semi Integrated';
    return form.charAt(0).toUpperCase() + form.slice(1);
  };

  return (
    <article className={styles.card}>
      {/* Ліва сторона: Зображення */}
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

      {/* Права сторона: Контент */}
      <div className={styles.card__content}>
        <div className={styles.card__mainInfo}>
          <div className={styles.card__titleRow}>
            <h2 className={styles.card__name}>{camper.name}</h2>
            {/* Виводимо ціну як ціле число, просто округливши її до найближчого цілого */}
            <span className={styles.card__price}>
              €{Math.round(camper.price)}
            </span>
          </div>

          <div className={styles.card__metaRow}>
            <div className={styles.card__rating}>
              <FaStar className={styles.card__starIcon} />
              <span>
                {camper.rating} ({camper.totalReviews} Reviews)
              </span>
            </div>
            <div className={styles.card__location}>
              <Image src="/map.svg" alt="Map pin icon" width={16} height={16} />
              <span>{camper.location}</span>
            </div>
          </div>
        </div>

        <p className={styles.card__description}>{camper.description}</p>

        <div className={styles.card__badges}>
          {/* 1. Паливо */}
          <div className={styles.badge}>
            <Image src="/fuel.svg" alt="Fuel icon" width={20} height={20} />
            <span>
              {camper.engine.charAt(0).toUpperCase() + camper.engine.slice(1)}
            </span>
          </div>

          {/* 2. Трансмісія */}
          <div className={styles.badge}>
            <Image
              src="/transmission.svg"
              alt="Transmission icon"
              width={20}
              height={20}
            />
            <span>
              {camper.transmission.charAt(0).toUpperCase() +
                camper.transmission.slice(1)}
            </span>
          </div>

          {/* 3. Тип кузова */}
          <div className={styles.badge}>
            <Image
              src="/van.svg"
              alt="Vehicle type icon"
              width={20}
              height={20}
            />
            <span>{formatForm(camper.form)}</span>
          </div>
        </div>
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
