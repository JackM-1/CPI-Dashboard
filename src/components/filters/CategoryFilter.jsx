import { X } from 'lucide-react';
import { CATEGORY_COLORS } from '../../utils/chartColors';
import { CATEGORY_KEYS } from '../../utils/calculations';
import { interpolate } from '../../i18n';

export default function CategoryFilter({ text, selected, onToggle, showAllItems, onShowAllItems }) {
  const selectedWithReference = showAllItems ? ['allItems', ...selected] : selected;

  return (
    <div className="filter-block category-filter">
      <div className="filter-heading">
        <strong>{text.trendHint}</strong>
        <span>{interpolate(text.selectedCount, { n: selected.length })}</span>
      </div>

      <div className="selected-tags">
        {selectedWithReference.map((key) => (
          <button
            className="selected-tag"
            style={{ '--tag-color': CATEGORY_COLORS[key] }}
            key={key}
            type="button"
            onClick={() => (key === 'allItems' ? onShowAllItems(false) : onToggle(key))}
          >
            {text.categories[key]}
            <X size={14} />
          </button>
        ))}
      </div>

      <div className="category-options" aria-label={text.availableCategories}>
        {CATEGORY_KEYS.filter((key) => !selected.includes(key)).map((key) => (
          <button key={key} type="button" onClick={() => onToggle(key)}>
            <span style={{ background: CATEGORY_COLORS[key] }} />
            {text.categories[key]}
          </button>
        ))}
      </div>

      <label className="switch-row">
        <span>{text.compareAll}</span>
        <input type="checkbox" checked={showAllItems} onChange={(event) => onShowAllItems(event.target.checked)} />
        <span className="switch" aria-hidden="true" />
      </label>
    </div>
  );
}
