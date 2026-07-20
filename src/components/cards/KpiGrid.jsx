import { ArrowUp, ChartNoAxesCombined, ShoppingBasket, TrendingUp } from 'lucide-react';
import { fmtMonth, fmtNum, fmtPct, interpolate } from '../../i18n';
import KpiCard from './KpiCard';

export default function KpiGrid({
  text,
  language,
  latestMonth,
  foodIndex,
  foodYoY,
  allItemsYoY,
  fastest,
}) {
  const comparisonMonthIndex = new Date(`${latestMonth}-01T12:00:00`);
  comparisonMonthIndex.setFullYear(comparisonMonthIndex.getFullYear() - 1);
  const comparisonMonth = comparisonMonthIndex.toISOString().slice(0, 7);

  return (
    <section className="kpi-grid" aria-label={text.keyIndicators}>
      <KpiCard
        icon={<ChartNoAxesCombined size={28} />}
        label={text.kpiFoodIndex}
        note={text.kpiIndexNote}
        value={fmtNum(foodIndex, language)}
        detail={fmtMonth(latestMonth, language)}
        tone="green"
      />
      <KpiCard
        icon={<ArrowUp size={28} />}
        label={text.kpiFoodYoY}
        note={interpolate(text.kpiYoYNote, { month: fmtMonth(comparisonMonth, language) })}
        value={foodYoY === null ? '—' : fmtPct(foodYoY, language)}
        detail={fmtMonth(latestMonth, language)}
        tone="blue"
      />
      <KpiCard
        icon={<TrendingUp size={28} />}
        label={text.kpiAllYoY}
        note={interpolate(text.kpiYoYNote, { month: fmtMonth(comparisonMonth, language) })}
        value={allItemsYoY === null ? '—' : fmtPct(allItemsYoY, language)}
        detail={fmtMonth(latestMonth, language)}
        tone="purple"
      />
      <KpiCard
        icon={<ShoppingBasket size={28} />}
        label={text.kpiFastest}
        note={interpolate(text.kpiYoYNote, { month: fmtMonth(comparisonMonth, language) })}
        value={text.categories[fastest.key]}
        detail={fmtPct(fastest.value, language)}
        tone="orange"
      />
    </section>
  );
}
