import TableRow from './TableRow.jsx';
import Badge from '../atoms/Badge.jsx';

export default {
  title: 'UI/molecules/TableRow',
  component: TableRow,
  render: (args) => (
    <table className="ui-table">
      <tbody><TableRow {...args} /></tbody>
    </table>
  ),
};

export const Default = {
  args: {
    columns: [{ key: 'name' }, { key: 'status' }],
    row: { name: 'Замовлення', status: 'Готово' },
  },
};

export const WithBadge = {
  args: {
    ...Default.args,
    columns: [
      { key: 'name' },
      { key: 'status', render: (row) => <Badge>{row.status}</Badge> },
    ],
  },
};
