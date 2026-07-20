export default function RangeSelector({ text, value, onChange }) {
  const options = [
    ['1y', text.range1y],
    ['3y', text.range3y],
    ['max', text.rangeMax],
  ];

  return (
    <fieldset className="segmented-control">
      <legend>{text.rangeLabel}</legend>
      <div>
        {options.map(([key, label]) => (
          <button
            className={value === key ? 'active' : ''}
            type="button"
            key={key}
            onClick={() => onChange(key)}
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
