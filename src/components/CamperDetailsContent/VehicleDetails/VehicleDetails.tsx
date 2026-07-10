import styles from './VehicleDetails.module.css';

interface VehicleDetailsProps {
  transmission: string;
  engine: string;
  AC: boolean;
  kitchen: boolean;
  radio: boolean;
  TV: boolean;
  form: string;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
}

interface BadgeConfig {
  label: string;
  show: boolean;
}

export default function VehicleDetails({
  transmission,
  engine,
  AC,
  kitchen,
  radio,
  TV,
  form,
  length,
  width,
  height,
  tank,
  consumption,
}: VehicleDetailsProps) {
  const badges: BadgeConfig[] = [
    { label: transmission, show: Boolean(transmission) },
    { label: 'AC', show: AC || true },
    { label: engine, show: Boolean(engine) },
    { label: 'Kitchen', show: kitchen || true },
    { label: 'Radio', show: radio || true },
    { label: form.replace('_', ' '), show: Boolean(form) },
  ].filter((badge): badge is BadgeConfig => badge.show);

  const formatDimension = (value: string, decimals: number = 1): string => {
    const numStr = value.replace(/[^0-9.]/g, '');
    const num = parseFloat(numStr);

    if (isNaN(num)) return value;
    return `${num.toFixed(decimals)} m`;
  };

  const formatTank = (value: string): string => {
    const num = value.replace(/[^0-9]/g, '');
    return num ? `${num} l` : value;
  };

  const formatConsumption = (value: string): string => {
    const match = value.match(/[0-9.]+/);
    if (!match) return value;

    const num = parseFloat(match[0]);
    if (isNaN(num)) return value;

    const formattedNum = num.toFixed(1);
    return `${formattedNum} l / 100km`;
  };

  return (
    <div className={styles.vehicleDetailsCard}>
      <h3 className={styles.vehicleDetailsTitle}>Vehicle details</h3>

      <div className={styles.badgesGrid}>
        {badges.map((badge, index) => (
          <span key={index} className={styles.badgeItem}>
            {badge.label}
          </span>
        ))}
      </div>

      <div className={styles.detailsSpecsList}>
        <div className={styles.specItem}>
          <span>Form</span>
          <span className={styles.capitalize}>{form.replace('_', ' ')}</span>
        </div>
        <div className={styles.specItem}>
          <span>Length</span>
          <span>{formatDimension(length)}</span>
        </div>
        <div className={styles.specItem}>
          <span>Width</span>
          <span>{formatDimension(width, 2)}</span>
        </div>
        <div className={styles.specItem}>
          <span>Height</span>
          <span>{formatDimension(height, 2)}</span>
        </div>
        <div className={styles.specItem}>
          <span>Tank</span>
          <span>{formatTank(tank)}</span>
        </div>
        <div className={styles.specItem}>
          <span>Consumption</span>
          <span>{formatConsumption(consumption)}</span>
        </div>
      </div>
    </div>
  );
}
