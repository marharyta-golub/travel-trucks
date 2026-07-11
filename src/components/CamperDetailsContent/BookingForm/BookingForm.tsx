'use client';

import { useState } from 'react';
import { FiAlertCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import styles from './BookingForm.module.css';

interface FormFields {
  name: string;
  email: string;
}

interface FormErrors {
  name?: string;
  email?: string;
}

interface BookingFormProps {
  camperId: string;
}

export default function BookingForm({ camperId }: BookingFormProps) {
  const [formData, setFormData] = useState<FormFields>({ name: '', email: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    const newErrors: FormErrors = {};

    const nameRegex = /^[a-zA-Zа-яА-ЯіІїЇєЄґҐьЬъЪыЫ\s]+$/;

    if (!formData.name.trim() || !nameRegex.test(formData.name)) {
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
    setIsLoading(true);

    try {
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

      toast.success('Booking successful! We are waiting for you.', {
        duration: 4000,
        style: {
          background: '#829b91',
          color: '#ffffff',
          fontFamily: 'var(--font-family)',
        },
      });

      setFormData({ name: '', email: '' });
    } catch (error) {
      console.error('Booking error:', error);

      toast.error('Something went wrong. Please try again.', {
        style: {
          fontFamily: 'var(--font-family)',
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.bookingCard}>
      <h3 className={styles.bookingTitle}>Book your campervan now</h3>
      <p className={styles.bookingSubtitle}>
        Stay connected! We are always ready to help you.
      </p>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.inputWrapper}>
          <div className={styles.inputContainer}>
            <input
              type="text"
              id="booking-name"
              className={`${styles.input} ${errors.name ? styles.input_error : ''}`}
              value={formData.name}
              onChange={e => {
                setFormData({ ...formData, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              placeholder={errors.name ? '' : 'Name*'}
              disabled={isLoading}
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

        <div className={styles.inputWrapper}>
          <div className={styles.inputContainer}>
            <input
              type="email"
              id="booking-email"
              className={`${styles.input} ${errors.email ? styles.input_error : ''}`}
              value={formData.email}
              onChange={e => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              placeholder={errors.email ? '' : 'Email*'}
              disabled={isLoading}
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

        <button type="submit" className={styles.btnSubmit} disabled={isLoading}>
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  );
}
