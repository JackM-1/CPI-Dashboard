import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { fmtPct } from '../../i18n';
import { CATEGORY_COLORS } from '../../utils/chartColors';

function ValueLabel({ x, y, width, value, language }) {
  const isNegative = value < 0;
  return (
    <text
      x={x + width / 2}
      y={isNegative ? y + 18 : y - 8}
      fill="currentColor"
      textAnchor="middle"
      fontSize="12"
      fontWeight="700"
    >
      {fmtPct(value, language)}
    </text>
  );
}

export default function InflationChart({ data, text, language }) {
  return (
    <div className="chart-area inflation-chart-area">
      <ResponsiveContainer width="100%" height={360}>
        <BarChart data={data} margin={{ top: 28, right: 10, left: -12, bottom: 66 }}>
          <CartesianGrid strokeDasharray="4 4" vertical={false} />
          <XAxis
            dataKey="key"
            interval={0}
            angle={-35}
            textAnchor="end"
            height={82}
            tickFormatter={(key) => text.categories[key]}
          />
          <YAxis tickFormatter={(value) => fmtPct(value, language, { digits: 0 })} />
          <Tooltip
            labelFormatter={(key) => text.categories[key]}
            formatter={(value) => [fmtPct(value, language, { sign: true }), text.colChange]}
          />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} isAnimationActive={false}>
            {data.map((entry) => <Cell key={entry.key} fill={CATEGORY_COLORS[entry.key]} />)}
            <LabelList dataKey="value" content={(props) => <ValueLabel {...props} language={language} />} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
