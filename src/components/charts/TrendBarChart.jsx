import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { fmtMonth, fmtNum } from '../../i18n';
import { CATEGORY_COLORS } from '../../utils/chartColors';

export default function TrendBarChart({
  data,
  keys,
  text,
  language,
}) {
  return (
    <div className="chart-area trend-chart-area">
      <ResponsiveContainer width="100%" height={360}>
        <BarChart
          data={data}
          margin={{
            top: 14,
            right: 18,
            left: 4,
            bottom: 8,
          }}
          barGap={2}
          barCategoryGap="18%"
        >
          <CartesianGrid
            strokeDasharray="4 4"
            vertical={false}
          />

          <XAxis
            dataKey="month"
            tickFormatter={(value) =>
              fmtMonth(value, language, 'short')
            }
            minTickGap={45}
          />

          <YAxis
            width={48}
            domain={['auto', 'auto']}
          />

          <Tooltip
            cursor={{
              fill: 'rgba(255, 255, 255, 0.04)',
            }}
            contentStyle={{
              borderRadius: 12,
              border:
                '1px solid rgba(255, 255, 255, 0.12)',
            }}
            labelFormatter={(value) =>
              fmtMonth(value, language)
            }
            formatter={(value, key) => [
              fmtNum(value, language),
              text.categories[key],
            ]}
          />

          <Legend
            formatter={(key) =>
              text.categories[key]
            }
            iconType="square"
            wrapperStyle={{
              paddingTop: 16,
            }}
          />

          {keys.map((key) => (
            <Bar
              key={key}
              dataKey={key}
              name={key}
              fill={CATEGORY_COLORS[key]}
              radius={[4, 4, 0, 0]}
              maxBarSize={24}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}