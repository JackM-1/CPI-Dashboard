import { useState } from 'react';
import { BarChart3, Table2 } from 'lucide-react';

import DataTable from './components/charts/DataTable';
import InflationChart from './components/charts/InflationChart';
import TrendChartPanel from './components/charts/TrendChartPanel';
import KpiGrid from './components/cards/KpiGrid';
import ViewToggle from './components/controls/ViewToggle';
import CategoryFilter from './components/filters/CategoryFilter';
import RangeSelector from './components/filters/RangeSelector';
import DashboardHeader from './components/layout/DashboardHeader';
import Footer from './components/layout/Footer';
import Sidebar from './components/layout/Sidebar';
import { MONTHS } from './data/cpiData';
import { useDashboard } from './hooks/useDashboard';
import { fmtMonth, translations } from './i18n';

export default function App() {
  const dashboard = useDashboard();

  const [trendView, setTrendView] = useState('line');

  const text = translations[dashboard.language];

  return (
    <div
      className="app"
      data-theme={dashboard.theme}
    >
      <a
        className="skip-link"
        href="#main-content"
      >
        {text.skipToContent}
      </a>

      <Sidebar
        text={text}
        language={dashboard.language}
        theme={dashboard.theme}
        onLanguage={dashboard.setLanguage}
        onTheme={dashboard.setTheme}
      />

      <div className="dashboard-shell">
        <main
          id="main-content"
          className="page-shell"
        >
          <DashboardHeader
            text={text}
            language={dashboard.language}
            latestMonth={dashboard.latestMonth}
            onReset={dashboard.reset}
          />

          <KpiGrid
            text={text}
            language={dashboard.language}
            latestMonth={dashboard.latestMonth}
            foodIndex={dashboard.latestFoodIndex}
            foodYoY={dashboard.foodYoY}
            allItemsYoY={dashboard.allItemsYoY}
            fastest={dashboard.fastestCategory}
          />

          <section
            className="panel controls-panel"
            aria-label={text.filters}
          >
            <CategoryFilter
              text={text}
              selected={dashboard.selectedCategories}
              onToggle={dashboard.toggleCategory}
              showAllItems={dashboard.showAllItems}
              onShowAllItems={
                dashboard.setShowAllItems
              }
            />

            <RangeSelector
              text={text}
              value={dashboard.range}
              onChange={dashboard.setRange}
            />

            <ViewToggle
              value={trendView}
              onChange={setTrendView}
              text={text}
            />
          </section>

          <section className="dashboard-grid">
            <TrendChartPanel
              view={trendView}
              data={dashboard.trendData}
              keys={dashboard.trendKeys}
              text={text}
              language={dashboard.language}
            />

            <article
              className="panel chart-panel"
              id="inflation"
            >
              <div className="section-heading chart-heading-with-control">
                <div>
                  <h2>
                    <BarChart3 size={22} />
                    {text.yoyTitle}
                  </h2>

                  <p>{text.yoyDesc}</p>
                </div>

                <label className="month-control">
                  <span>{text.monthLabel}</span>

                  <select
                    value={
                      dashboard.selectedMonthIndex
                    }
                    onChange={(event) =>
                      dashboard.setSelectedMonthIndex(
                        Number(event.target.value)
                      )
                    }
                  >
                    {MONTHS.map((month, index) => (
                      <option
                        key={month}
                        value={index}
                        disabled={index < 12}
                      >
                        {fmtMonth(
                          month,
                          dashboard.language
                        )}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <InflationChart
                data={dashboard.yearOverYearData}
                text={text}
                language={dashboard.language}
              />
            </article>
          </section>

          <section className="panel table-section" id="dataTable">
            <div>
              <Table2 size={21} />
              <strong>{text.dataTable}</strong>
              <span>{text.tableDescription}</span>
            </div>

            <div className="table-full-width">
              <DataTable
                data={dashboard.yearOverYearData}
                text={text}
                language={dashboard.language}
              />
            </div>
          </section>
        </main>

        <Footer text={text} />
      </div>
    </div>
  );
}