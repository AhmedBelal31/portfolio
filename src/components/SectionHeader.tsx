interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, label, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <div>
        <span className="mono-label">
          {index} / {label}
        </span>
        <h2 className="serif-display section-title">{title}</h2>
      </div>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
