import { BarChart3, LineChart } from 'lucide-react';

export default function ViewToggle({
  value,
  onChange,
  text,
}) {
  return (
    <div className="view-control">
      <strong>{text.viewAs}</strong>

      <div className="view-toggle-buttons">
        <button
          type="button"
          className={value === 'line' ? 'active' : ''}
          aria-label={text.chartView}
          aria-pressed={value === 'line'}
          title={text.chartView}
          onClick={() => onChange('line')}
        >
          <LineChart size={20} />
        </button>

        <button
          type="button"
          className={value === 'bar' ? 'active' : ''}
          aria-label={text.barView}
          aria-pressed={value === 'bar'}
          title={text.barView}
          onClick={() => onChange('bar')}
        >
          <BarChart3 size={20} />
        </button>
      </div>
    </div>
  );
}