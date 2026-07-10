'use client';

import { useState } from 'react';
import { FiAlertCircle } from 'react-icons/fi';
import toast from 'react-hot-toast'; // Твоя бібліотека для нотифікацій
import styles from './BookingForm.module.css';

interface FormFields {
  name: string;
  email: string;
}

interface FormErrors {
  name?: string;
  email?: string;
}

// 🌟 Приймаємо id кемпера через props, щоб підставити в URL запиту
interface BookingFormProps {
  camperId: string;
}

export default function BookingForm({ camperId }: BookingFormProps) {
  const [formData, setFormData] = useState<FormFields>({ name: '', email: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // 🌟 Робимо функцію асинхронною (async)
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter your email.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsLoading(true); // Вмикаємо стан завантаження (кнопка блокується)

    try {
      // 🌟 РЕАЛЬНИЙ ЗАПИТ НА БЕКЕНД ЗГІДНО ЗІ SWAGGER
      const response = await fetch(
        `https://campers-api.goit.study/campers/${camperId}/booking-requests`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        },
      );

      if (!response.ok) {
        throw new Error('Server error during booking');
      }

      // 🌟 Нотифікація про успішне бронювання
      toast.success('Booking successful! We are waiting for you.', {
        duration: 4000,
        style: {
          background: '#829b91', // Твій фірмовий колір var(--grey-green)
          color: '#ffffff',
          fontFamily: 'var(--font-family)',
        },
      });

      // Очищаємо форму після успіху
      setFormData({ name: '', email: '' });
    } catch (error) {
      console.error('Booking error:', error);

      // Нотифікація про помилку
      toast.error('Something went wrong. Please try again.', {
        style: {
          fontFamily: 'var(--font-family)',
        },
      });
    } finally {
      setIsLoading(false); // Вимикаємо лоадер
    }
  };

  return (
    <div className={styles.bookingCard}>
      <h3 className={styles.bookingTitle}>Book your campervan now</h3>
      <p className={styles.bookingSubtitle}>
        Stay connected! We are always ready to help you.
      </p>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {/* INPUT: NAME */}
        <div className={styles.inputWrapper}>
          <div className={styles.inputContainer}>
            <input
              type="text"
              id="booking-name"
              className={`${styles.input} ${errors.name ? styles.input_error : ''}`}
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder={errors.name ? '' : 'Name*'}
              disabled={isLoading} // Блокуємо інпут під час відправки
              required
            />
            {errors.name && (
              <label htmlFor="booking-name" className={styles.label_error}>
                Name*
              </label>
            )}
            {errors.name && <FiAlertCircle className={styles.errorIcon} />}
          </div>
          {errors.name && <p className={styles.errorMessage}>{errors.name}</p>}
        </div>

        {/* INPUT: EMAIL */}
        <div className={styles.inputWrapper}>
          <div className={styles.inputContainer}>
            <input
              type="email"
              id="booking-email"
              className={`${styles.input} ${errors.email ? styles.input_error : ''}`}
              value={formData.email}
              onChange={e =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder={errors.email ? '' : 'Email*'}
              disabled={isLoading} // Блокуємо інпут під час відправки
              required
            />
            {errors.email && (
              <label htmlFor="booking-email" className={styles.label_error}>
                Email*
              </label>
            )}
            {errors.email && <FiAlertCircle className={styles.errorIcon} />}
          </div>
          {errors.email && (
            <p className={styles.errorMessage}>{errors.email}</p>
          )}
        </div>

        {/* КНОПКА З ДИНАМІЧНИМ ТЕКСТОМ ТА БЛОКУВАННЯМ */}
        <button type="submit" className={styles.btnSubmit} disabled={isLoading}>
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  );
}
