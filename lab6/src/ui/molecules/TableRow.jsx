import '../ui.css';

function TableRow({ columns, row, onRowClick }) {
  function handleClick(event) {
    if (event.target.closest('a, button, input, select, textarea, label')) return;
    onRowClick(row);
  }

  return (
    <tr className={onRowClick ? 'ui-row-clickable' : ''} onClick={onRowClick && handleClick}>
      {columns.map((column) => (
        <td key={column.key}>
          {column.render ? column.render(row) : row[column.key]}
        </td>
      ))}
    </tr>
  );
}

export default TableRow;
