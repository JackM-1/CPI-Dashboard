import { BarChart3, LineChart } from 'lucide-react';

import TrendBarChart from './TrendBarChart';
import TrendChart from './TrendChart';

export default function TrendChartPanel({
  view,
  data,
  keys,
  text,
  language,
}) {
  const isLineView = view === 'line';

  return (
    <article
      className="panel chart-panel"
      id="trends"
    >
      <div className="section-heading">
        <div>
          <h2>
            {isLineView ? (
              <LineChart size={22} />
            ) : (
              <BarChart3 size={22} />
            )}

            {text.trendTitle}
          </h2>

          <p>{text.trendDesc}</p>
        </div>
      </div>

      {isLineView ? (
        <TrendChart
          data={data}
          keys={keys}
          text={text}
          language={language}
        />
      ) : (
        <TrendBarChart
          data={data}
          keys={keys}
          text={text}
          language={language}
        />
      )}
    </article>
  );
}