import Table from './Table.jsx';

export default { title: 'UI/organisms/Table', component: Table, render: (args) => (<Table {...args}><thead><tr><th>Назва</th><th>Кількість</th></tr></thead><tbody><tr><td>Приклад</td><td>5</td></tr></tbody></Table>) };

export const Default = {};
export const Compact = { args: { variant: 'compact' } };
