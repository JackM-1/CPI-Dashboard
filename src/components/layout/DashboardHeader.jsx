import { Info, RotateCcw } from 'lucide-react';
import { fmtMonth } from '../../i18n';

export default function DashboardHeader({ text, language, latestMonth, onReset }) {
  return (
    <header className="dashboard-header">
      <div>
        <h1>{text.title}</h1>
        <p>{text.subtitle}</p>
      </div>
      <div className="header-actions">
        <span className="data-date">
          {text.updated} {fmtMonth(latestMonth, language)}
          <Info size={16} />
        </span>
        <button className="reset-button" type="button" onClick={onReset}>
          {text.reset}
          <RotateCcw size={17} />
        </button>
      </div>
    </header>
  );
}
