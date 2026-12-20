function DataTable({ columns, rows }) {
  return (
    <table className="ad-table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col}>{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>{row.page}</td>
            <td>{row.visits}</td>
            <td>{row.conversion}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default DataTable
