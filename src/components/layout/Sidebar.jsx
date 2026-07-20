import {
  BarChart3,
  Info,
  LayoutDashboard,
  LineChart,
  Moon,
  Sun,
  Table2,
} from 'lucide-react';

const NAV_ITEMS = [
  ['dashboard', LayoutDashboard],
  ['trends', LineChart],
  ['inflation', BarChart3],
  ['dataTable', Table2],
  ['about', Info],
];

export default function Sidebar({ text, language, theme, onLanguage, onTheme }) {
  return (
    <aside className="sidebar" aria-label={text.navigation}>
      <div className="sidebar-brand">
        <div className="brand-icon" aria-hidden="true">🛒</div>
        <strong>CPI Explorer</strong>
        <span>Canada</span>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(([key, Icon], index) => (
          <a
            className={index === 0 ? 'nav-link active' : 'nav-link'}
            href={key === 'dashboard' ? '#main-content' : `#${key}`}
            key={key}
          >
            <Icon size={20} />
            <span>{text.nav[key]}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-settings">
        <div className="setting-group">
          <span>{text.language}</span>
          <div className="two-option-toggle">
            <button className={language === 'en' ? 'active' : ''} type="button" onClick={() => onLanguage('en')}>EN</button>
            <button className={language === 'fr' ? 'active' : ''} type="button" onClick={() => onLanguage('fr')}>FR</button>
          </div>
        </div>

        <div className="setting-group">
          <span>{text.theme}</span>
          <div className="two-option-toggle icon-toggle">
            <button className={theme === 'light' ? 'active' : ''} type="button" onClick={() => onTheme('light')} aria-label={text.themeToLight}>
              <Sun size={18} />
            </button>
            <button className={theme === 'dark' ? 'active' : ''} type="button" onClick={() => onTheme('dark')} aria-label={text.themeToDark}>
              <Moon size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="sidebar-source">
        <span>{text.sourceShort}</span>
        <span>Table 18-10-0004-03</span>
        <span>{text.updatedShort}</span>
      </div>
    </aside>
  );
}
