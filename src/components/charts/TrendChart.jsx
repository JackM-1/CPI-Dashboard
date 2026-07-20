import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { fmtMonth, fmtNum } from '../../i18n';
import { CATEGORY_COLORS, CATEGORY_MARKERS } from '../../utils/chartColors';

function Marker({ cx, cy, stroke, payload, dataKey }) {
  if (cx == null || cy == null) return null;
  const shape = CATEGORY_MARKERS[dataKey];
  const common = { fill: stroke, stroke: '#0c1525', strokeWidth: 1.2 };

  if (shape === 'square') return <rect x={cx - 3.5} y={cy - 3.5} width="7" height="7" rx="1" {...common} />;
  if (shape === 'diamond') return <rect x={cx - 3.5} y={cy - 3.5} width="7" height="7" transform={`rotate(45 ${cx} ${cy})`} {...common} />;
  if (shape === 'triangle') return <path d={`M ${cx} ${cy - 4.5} L ${cx + 4.5} ${cy + 4} L ${cx - 4.5} ${cy + 4} Z`} {...common} />;
  if (shape === 'triangleDown') return <path d={`M ${cx - 4.5} ${cy - 4} L ${cx + 4.5} ${cy - 4} L ${cx} ${cy + 4.5} Z`} {...common} />;
  return <circle cx={cx} cy={cy} r="3.5" {...common} />;
}

export default function TrendChart({ data, keys, text, language }) {
  return (
    <div className="chart-area trend-chart-area">
      <ResponsiveContainer width="100%" height={360}>
        <LineChart data={data} margin={{ top: 14, right: 18, left: 4, bottom: 8 }}>
          <CartesianGrid strokeDasharray="4 4" vertical={false} />
          <XAxis dataKey="month" tickFormatter={(value) => fmtMonth(value, language, 'short')} minTickGap={45} />
          <YAxis width={48} domain={['auto', 'auto']} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: '1px solid rgba(255,255,255,.12)' }}
            labelFormatter={(value) => fmtMonth(value, language)}
            formatter={(value, key) => [fmtNum(value, language), text.categories[key]]}
          />
          <Legend formatter={(key) => text.categories[key]} iconType="circle" wrapperStyle={{ paddingTop: 16 }} />
          {keys.map((key) => (
            <Line
              key={key}
              dataKey={key}
              type="monotone"
              stroke={CATEGORY_COLORS[key]}
              strokeWidth={key === 'food' ? 3 : 2.5}
              dot={(props) => <Marker {...props} dataKey={key} />}
              activeDot={{ r: 6, strokeWidth: 2, fill: CATEGORY_COLORS[key] }}
              isAnimationActive={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
