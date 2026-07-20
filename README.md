# Canadian Food CPI Dashboard

A bilingual React dashboard visualizing Canadian food Consumer Price Index data from Statistics Canada.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Structure

- `src/App.jsx` composes the dashboard.
- `src/i18n.js` contains all English/French strings and formatting helpers.
- `src/hooks/useDashboard.js` contains dashboard state and derived data.
- `src/components/` contains reusable charts, filters, cards, and layout components.
- `src/data/cpiData.js` contains the processed CPI series.
- `src/utils/calculations.js` contains reusable calculations.

## Data source

Statistics Canada, Consumer Price Index, monthly, not seasonally adjusted, Canada. Table 18-10-0004-03 / underlying CPI table 18-10-0004-01.
