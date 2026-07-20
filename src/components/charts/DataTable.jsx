import { fmtNum, fmtPct } from '../../i18n';

export default function DataTable({ data, text, language }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>{text.colCategory}</th>
            <th>{text.colIndex}</th>
            <th>{text.colChange}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.key}>
              <td>{text.categories[row.key]}</td>
              <td>{fmtNum(row.index, language)}</td>
              <td>{fmtPct(row.value, language, { sign: true })}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
