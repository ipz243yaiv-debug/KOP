import Select from './Select.jsx';

export default { title: 'UI/atoms/Select', component: Select, render: (args) => (<Select {...args}><option value="all">Усі</option><option value="one">Один</option></Select>) };

export const Default = {};
export const Error = { args: { variant: 'error' } };
export const Disabled = { args: { disabled: true } };
