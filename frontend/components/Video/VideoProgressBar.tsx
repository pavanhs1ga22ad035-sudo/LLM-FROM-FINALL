type VideoProgressBarProps = {
  value: number;
  label: string;
};

export function VideoProgressBar({ value, label }: VideoProgressBarProps) {
  return (
    <div className="progress-card">
      <div className="progress-card__header">
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <div className="progress-card__track" aria-hidden="true">
        <div className="progress-card__fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
