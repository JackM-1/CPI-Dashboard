import { Moon, RotateCcw, Sun } from 'lucide-react';
import Button from '../common/Button';

export default function Header({ text, language, theme, onLanguage, onTheme, onReset }) {
  return (
    <header className="topbar">
      <a className="skip-link" href="#main-content">{text.skipToContent}</a>
      <div className="brand-mark" aria-hidden="true">CPI</div>
      <strong className="brand-name">{text.brand}</strong>
      <div className="topbar-actions">
        <Button className="icon-button" onClick={onReset} aria-label={text.reset} title={text.reset}>
          <RotateCcw size={18} />
        </Button>
        <Button
          className="icon-button"
          onClick={onTheme}
          aria-label={theme === 'dark' ? text.themeToLight : text.themeToDark}
          title={theme === 'dark' ? text.themeToLight : text.themeToDark}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </Button>
        <Button className="language-button" onClick={onLanguage}>
          {language === 'en' ? 'FR' : 'EN'}
        </Button>
      </div>
    </header>
  );
}
