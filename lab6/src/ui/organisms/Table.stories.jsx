import Table from './Table.jsx';

export default { title: 'UI/organisms/Table', component: Table };

export const Default = {
  args: {
    columns: [
      { key: 'name', label: 'Назва' },
      { key: 'count', label: 'Кількість' },
    ],
    rows: [
      { id: 1, name: 'Книги', count: 5 },
      { id: 2, name: 'Журнали', count: 3 },
    ],
  },
};

export const Compact = { args: { ...Default.args, variant: 'compact' } };
