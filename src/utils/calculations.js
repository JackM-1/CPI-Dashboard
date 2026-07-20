export const CATEGORY_KEYS = [
  'food',
  'meat',
  'fish',
  'dairyEggs',
  'bakery',
  'freshFruit',
  'freshVeg',
  'restaurants',
];

export function yearOverYear(series, index) {
  if (index < 12 || !Number.isFinite(series[index - 12])) return null;
  return ((series[index] / series[index - 12]) - 1) * 100;
}

export function buildTrendData(months, series, selectedKeys, startIndex, endIndex) {
  return months.slice(startIndex, endIndex + 1).map((month, offset) => {
    const sourceIndex = startIndex + offset;
    return selectedKeys.reduce(
      (row, key) => ({ ...row, [key]: series[key][sourceIndex] }),
      { month },
    );
  });
}

export function buildYearOverYearData(series, index) {
  return CATEGORY_KEYS.map((key) => ({
    key,
    value: yearOverYear(series[key], index),
    index: series[key][index],
  })).filter((item) => item.value !== null);
}

export function getRangeStart(range, endIndex) {
  if (range === '1y') return Math.max(0, endIndex - 11);
  if (range === '3y') return Math.max(0, endIndex - 35);
  return 0;
}
