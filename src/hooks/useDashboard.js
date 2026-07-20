import { useMemo, useState } from 'react';
import { MONTHS, SERIES } from '../data/cpiData';
import {
  buildTrendData,
  buildYearOverYearData,
  getRangeStart,
  yearOverYear,
} from '../utils/calculations';

const DEFAULT_CATEGORIES = ['food', 'meat', 'freshVeg'];

export function useDashboard() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('dark');
  const [selectedCategories, setSelectedCategories] = useState(DEFAULT_CATEGORIES);
  const [showAllItems, setShowAllItems] = useState(true);
  const [range, setRange] = useState('3y');
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(MONTHS.length - 1);
  const startIndex = getRangeStart(range, selectedMonthIndex);

  const trendKeys = showAllItems
    ? ['allItems', ...selectedCategories]
    : selectedCategories;

  const trendData = useMemo(
    () => buildTrendData(MONTHS, SERIES, trendKeys, startIndex, selectedMonthIndex),
    [startIndex, selectedMonthIndex, trendKeys.join('|')],
  );

  const yearOverYearData = useMemo(
    () => buildYearOverYearData(SERIES, selectedMonthIndex),
    [selectedMonthIndex],
  );

  const fastestCategory = useMemo(
    () => yearOverYearData.reduce(
      (largest, item) => (item.value > largest.value ? item : largest),
      yearOverYearData[0],
    ),
    [yearOverYearData],
  );

  function toggleCategory(key) {
    setSelectedCategories((current) => {
      if (current.includes(key)) return current.filter((item) => item !== key);
      if (current.length >= 4) return current;
      return [...current, key];
    });
  }

  function reset() {
    setSelectedCategories(DEFAULT_CATEGORIES);
    setShowAllItems(true);
    setRange('3y');
    setSelectedMonthIndex(MONTHS.length - 1);
  }

  return {
    language,
    setLanguage,
    theme,
    setTheme,
    selectedCategories,
    toggleCategory,
    showAllItems,
    setShowAllItems,
    range,
    setRange,
    selectedMonthIndex,
    setSelectedMonthIndex,
    trendKeys,
    trendData,
    yearOverYearData,
    latestMonth: MONTHS[selectedMonthIndex],
    latestFoodIndex: SERIES.food[selectedMonthIndex],
    foodYoY: yearOverYear(SERIES.food, selectedMonthIndex),
    allItemsYoY: yearOverYear(SERIES.allItems, selectedMonthIndex),
    fastestCategory,
    reset,
  };
}
