import Card from './Card.jsx';

export default { title: 'UI/atoms/Card', component: Card, render: (args) => (<Card {...args}>Вміст картки</Card>) };

export const Default = {};
export const Outlined = { args: { variant: 'outlined' } };
