// UI strings and locale helpers for the bilingual dashboard.

export const translations = {
  en: {
    langName: 'English',
    navigation: 'Dashboard navigation',
    language: 'Language / Langue',
    theme: 'Theme',
    brand: 'CPI visualizer · Canada',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    reset: 'Reset filters',
    selectedCount: '{n} of 4 selected',
    skipToContent: 'Skip to content',
    title: 'Canadian Food Prices',
    subtitle:
      'Explore how grocery and restaurant prices have changed in Canada since 2020, as measured by the Consumer Price Index.',
    updated: 'Data to',
    updatedShort: 'Data to May 2026',
    sourceShort: 'Source: Statistics Canada',
    filters: 'Dashboard filters',
    keyIndicators: 'Key indicators',
    availableCategories: 'Available categories',
    kpiFoodIndex: 'Food Price Index',
    kpiIndexNote: '(2002 = 100)',
    kpiFoodYoY: 'Food Inflation (12 mo.)',
    kpiAllYoY: 'All-Items Inflation (12 mo.)',
    kpiFastest: 'Fastest Rising (12 mo.)',
    kpiYoYNote: 'vs. {month}',
    trendTitle: 'Price Trends by Category',
    trendDesc:
      'Consumer Price Index (2002 = 100). A higher value means prices have risen more since 2002.',
    trendHint: 'Select up to 4 categories',
    compareAll: 'Compare with all-items CPI',
    range1y: '1 Year',
    range3y: '3 Years',
    rangeMax: 'Max',
    rangeLabel: 'Time range',
    viewAs: 'View as',
    chartView: 'Line chart view',
    barView: 'Bar chart view',
    yoyTitle: '12-Month Change by Category',
    yoyDesc:
      'Percentage change in prices compared with the same month one year earlier.',
    monthLabel: 'Month',
    dataTable: 'Data Table',
    tableDescription: 'View the data in table format.',
    tableToggle: 'Show Table',
    hideTable: 'Hide Table',
    colCategory: 'Category',
    colIndex: 'Index',
    colChange: '12-month change',
    axisIndex: 'Index (2002 = 100)',
    axisChange: 'Change over 12 months (%)',
    source:
      'Source: Statistics Canada, Table 18-10-0004-03 — Consumer Price Index, monthly, not seasonally adjusted (Canada). Data extracted July 18, 2026.',
    nav: {
      dashboard: 'Dashboard',
      trends: 'Trends',
      inflation: 'Inflation',
      dataTable: 'Data Table',
      about: 'About',
    },
    categories: {
      allItems: 'All items (CPI)',
      food: 'Food (all)',
      meat: 'Meat',
      fish: 'Fish & seafood',
      dairyEggs: 'Dairy & eggs',
      bakery: 'Bakery & cereals',
      freshFruit: 'Fresh fruit',
      freshVeg: 'Fresh vegetables',
      restaurants: 'Restaurants',
    },
  },
  fr: {
    langName: 'Français',
    navigation: 'Navigation du tableau de bord',
    language: 'Langue / Language',
    theme: 'Thème',
    brand: 'Explorateur IPC · Canada',
    themeToLight: 'Passer au mode clair',
    themeToDark: 'Passer au mode sombre',
    reset: 'Réinitialiser les filtres',
    selectedCount: '{n} sur 4 sélectionnées',
    skipToContent: 'Aller au contenu',
    title: 'Prix des aliments au Canada',
    subtitle:
      "Explorez l’évolution des prix en épicerie et au restaurant au Canada depuis 2020, telle que mesurée par l’Indice des prix à la consommation.",
    updated: 'Données jusqu’en',
    updatedShort: 'Données jusqu’en mai 2026',
    sourceShort: 'Source : Statistique Canada',
    filters: 'Filtres du tableau de bord',
    keyIndicators: 'Indicateurs clés',
    availableCategories: 'Catégories disponibles',
    kpiFoodIndex: 'Indice des prix des aliments',
    kpiIndexNote: '(2002 = 100)',
    kpiFoodYoY: 'Inflation alimentaire (12 mois)',
    kpiAllYoY: 'Inflation d’ensemble (12 mois)',
    kpiFastest: 'Plus forte hausse (12 mois)',
    kpiYoYNote: 'p/r à {month}',
    trendTitle: 'Évolution des prix par catégorie',
    trendDesc:
      "Indice des prix à la consommation (2002 = 100). Une valeur plus élevée signifie que les prix ont davantage augmenté depuis 2002.",
    trendHint: 'Sélectionnez jusqu’à 4 catégories',
    compareAll: 'Comparer avec l’IPC d’ensemble',
    range1y: '1 an',
    range3y: '3 ans',
    rangeMax: 'Max',
    rangeLabel: 'Période',
    viewAs: 'Afficher comme',
    chartView: 'Vue graphique linéaire',
    barView: 'Vue graphique à barres',
    yoyTitle: 'Variation sur 12 mois par catégorie',
    yoyDesc:
      "Variation des prix, en pourcentage, par rapport au même mois de l’année précédente.",
    monthLabel: 'Mois',
    dataTable: 'Tableau de données',
    tableDescription: 'Afficher les données sous forme de tableau.',
    tableToggle: 'Afficher le tableau',
    hideTable: 'Masquer le tableau',
    colCategory: 'Catégorie',
    colIndex: 'Indice',
    colChange: 'Variation sur 12 mois',
    axisIndex: 'Indice (2002 = 100)',
    axisChange: 'Variation sur 12 mois (%)',
    source:
      'Source : Statistique Canada, tableau 18-10-0004-03 — Indice des prix à la consommation, mensuel, non désaisonnalisé (Canada). Données extraites le 18 juillet 2026.',
    nav: {
      dashboard: 'Tableau de bord',
      trends: 'Tendances',
      inflation: 'Inflation',
      dataTable: 'Tableau de données',
      about: 'À propos',
    },
    categories: {
      allItems: 'Ensemble (IPC)',
      food: 'Aliments (tous)',
      meat: 'Viande',
      fish: 'Poisson et fruits de mer',
      dairyEggs: 'Produits laitiers et œufs',
      bakery: 'Boulangerie et céréales',
      freshFruit: 'Fruits frais',
      freshVeg: 'Légumes frais',
      restaurants: 'Restaurants',
    },
  },
};

export const locale = (lang) => (lang === 'fr' ? 'fr-CA' : 'en-CA');

export function interpolate(value, params = {}) {
  return Object.entries(params).reduce(
    (text, [key, replacement]) => text.replaceAll(`{${key}}`, String(replacement)),
    value,
  );
}

export function fmtMonth(month, lang, style = 'long') {
  const [year, monthNumber] = month.split('-').map(Number);
  return new Intl.DateTimeFormat(locale(lang), {
    year: 'numeric',
    month: style,
  }).format(new Date(year, monthNumber - 1, 1));
}

export function fmtNum(value, lang, digits = 1) {
  return new Intl.NumberFormat(locale(lang), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function fmtPct(value, lang, { sign = false, digits = 1 } = {}) {
  const number = new Intl.NumberFormat(locale(lang), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    signDisplay: sign ? 'always' : 'auto',
  }).format(value);
  return lang === 'fr' ? `${number} %` : `${number}%`;
}
