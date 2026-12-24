import TableRow from '../molecules/TableRow.jsx';

function Table({ columns, rows, rowKey = 'id', onRowClick, variant = 'default', ...props }) {
  return (
    <div className="table-scroll">
      <table className={`ui-table ui-table--${variant}`} {...props}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col">{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <TableRow key={row[rowKey]} columns={columns} row={row} onRowClick={onRowClick} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
