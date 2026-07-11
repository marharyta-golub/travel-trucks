'use client';

import Image from 'next/image';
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
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.locationGroup}>
          <label htmlFor="location" className={styles.label}>
            Location
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="City"
              defaultValue=""
              className={styles.input}
            />
            <Image
              src="/map.svg"
              alt="Map icon"
              width={20}
              height={20}
              className={styles.inputIcon}
            />
          </div>
        </div>

        <h3 className={styles.mainFiltersTitle}>Filters</h3>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Camper form</legend>
          <ul className={styles.optionsList}>
            {CAMPER_FORMS.map(form => {
              const targetValue = formatFormValue(form);
              return (
                <li key={form} className={styles.optionItem}>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="form"
                      value={targetValue}
                      className={styles.radioInput}
                    />
                    <span className={styles.customRadio}></span>
                    <span className={styles.optionText}>{form}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Engine</legend>
          <ul className={styles.optionsList}>
            {ENGINES.map(engine => {
              const targetValue = engine.toLowerCase();
              return (
                <li key={engine} className={styles.optionItem}>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="engine"
                      value={targetValue}
                      className={styles.radioInput}
                    />
                    <span className={styles.customRadio}></span>
                    <span className={styles.optionText}>{engine}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Transmission</legend>
          <ul className={styles.optionsList}>
            {TRANSMISSIONS.map(trans => {
              const targetValue = trans.toLowerCase();
              return (
                <li key={trans} className={styles.optionItem}>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="transmission"
                      value={targetValue}
                      className={styles.radioInput}
                    />
                    <span className={styles.customRadio}></span>
                    <span className={styles.optionText}>{trans}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <div className={styles.actions}>
          <button type="submit" className={styles.btnSearch}>
            Search
          </button>
          <button
            type="button"
            className={styles.btnClear}
            onClick={e => {
              const form = e.currentTarget.form;
              if (form) form.reset();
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
