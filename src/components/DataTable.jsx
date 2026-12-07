// rows: arrays of cells; a cell is a string or { text, className }
export default function DataTable({ headers, rows }) {
  return (
    <table>
      <thead>
        <tr>
          {headers.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) =>
              typeof cell === 'string' ? (
                <td key={j}>{cell}</td>
              ) : (
                <td key={j} className={cell.className}>
                  {cell.text}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
