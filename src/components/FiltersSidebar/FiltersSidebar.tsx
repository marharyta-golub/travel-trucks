'use client';

import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import styles from './FiltersSidebar.module.css';

const CAMPER_FORMS = ['Alcove', 'Panel Van', 'Integrated', 'Semi Integrated'];
const ENGINES = ['Diesel', 'Petrol', 'Hybrid', 'Electric'];
const TRANSMISSIONS = ['Automatic', 'Manual'];

interface FiltersSidebarProps {
  onApplyFilters: (formData: FormData) => void;
  onResetFilters: () => void;
}

export default function FiltersSidebar({
  onApplyFilters,
  onResetFilters,
}: FiltersSidebarProps) {
  const searchParams = useSearchParams();

  // Отримуємо поточні значення з URL ТІЛЬКИ для того, щоб підставити початковий стан при завантаженні сторінки
  const currentOpacity = searchParams.get('location') ?? '';
  const currentForm = searchParams.get('form') ?? '';
  const currentEngine = searchParams.get('engine') ?? '';
  const currentTransmission = searchParams.get('transmission') ?? '';

  const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onApplyFilters(formData);
  };

  const formatFormValue = (f: string) => {
    if (f === 'Panel Van') return 'panel_van';
    if (f === 'Semi Integrated') return 'semi_integrated';
    return f.toLowerCase();
  };

  return (
    <aside className={styles.sidebar}>
      <form
        className={styles.form}
        onSubmit={handleSubmit}
        // key змушує всю форму повністю переініціалізуватися, коли ми тиснемо Clear filters
      >
        {/* 1. Блок локації */}
        <div className={styles.locationGroup}>
          <label htmlFor="location" className={styles.label}>
            Location
          </label>
          <div className={styles.inputWrapper}>
            <Image
              src="/map.svg"
              alt="Map icon"
              width={20}
              height={20}
              className={styles.inputIcon}
            />
            <input
              id="location"
              name="location"
              type="text"
              placeholder="City"
              defaultValue={currentOpacity}
              className={styles.input}
            />
          </div>
        </div>

        <h3 className={styles.mainFiltersTitle}>Filters</h3>

        {/* 2. Категорія: Camper form */}
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Camper form</legend>
          <div className={styles.optionsList}>
            {CAMPER_FORMS.map(form => {
              const targetValue = formatFormValue(form);
              return (
                <label key={form} className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="form"
                    value={targetValue} // Відправляємо відформатоване значення
                    defaultChecked={currentForm === targetValue} // Використовуємо defaultChecked для початкового стану
                    className={styles.radioInput}
                  />
                  <span className={styles.customRadio}></span>
                  <span className={styles.optionText}>{form}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* 3. Категорія: Engine */}
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Engine</legend>
          <div className={styles.optionsList}>
            {ENGINES.map(engine => {
              const targetValue = engine.toLowerCase();
              return (
                <label key={engine} className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="engine"
                    value={targetValue}
                    defaultChecked={currentEngine === targetValue}
                    className={styles.radioInput}
                  />
                  <span className={styles.customRadio}></span>
                  <span className={styles.optionText}>{engine}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* 4. Категорія: Transmission */}
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Transmission</legend>
          <div className={styles.optionsList}>
            {TRANSMISSIONS.map(trans => {
              const targetValue = trans.toLowerCase();
              return (
                <label key={trans} className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="transmission"
                    value={targetValue}
                    defaultChecked={currentTransmission === targetValue}
                    className={styles.radioInput}
                  />
                  <span className={styles.customRadio}></span>
                  <span className={styles.optionText}>{trans}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* 5. Кнопки дій внизу форми */}
        <div className={styles.actions}>
          <button type="submit" className={styles.btnSearch}>
            Search
          </button>
          <button
            type="button"
            className={styles.btnClear}
            onClick={e => {
              // 1. Знаходимо батьківську форму елемента і повністю її скидаємо візуально
              const form = e.currentTarget.form;
              if (form) form.reset();

              // 2. Викликаємо наш оригінальний метод, який чистить URL-рядок
              onResetFilters();
            }}>
            <Image
              src="/close.svg"
              alt="Clear filters"
              width={20}
              height={20}
            />
            <span>Clear filters</span>
          </button>
        </div>
      </form>
    </aside>
  );
}
