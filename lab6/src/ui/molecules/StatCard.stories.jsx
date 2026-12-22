import StatCard from './StatCard.jsx';

export default { title: 'UI/molecules/StatCard', component: StatCard, render: (args) => (<StatCard {...args} />) };

export const Default = { args: { title: 'Записів', value: 42, description: 'У поточній вибірці' } };
export const Outlined = { args: { ...Default.args, variant: 'outlined' } };
