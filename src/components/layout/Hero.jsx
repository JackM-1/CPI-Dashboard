import { fmtMonth } from '../../i18n';

export default function Hero({ text, language, latestMonth }) {
  return (
    <section className="hero">
      <div>
        <p className="eyebrow">Statistics Canada · Consumer Price Index</p>
        <h1>{text.title}</h1>
        <p className="hero-copy">{text.subtitle}</p>
      </div>
      <div className="updated-badge">
        <span>{text.updated}</span>
        <strong>{fmtMonth(latestMonth, language)}</strong>
      </div>
    </section>
  );
}
