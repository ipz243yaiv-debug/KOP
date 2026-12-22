import Input from './Input.jsx';

export default { title: 'UI/atoms/Input', component: Input, render: (args) => (<Input {...args} />) };

export const Default = { args: { placeholder: 'Введіть назву' } };
export const Error = { args: { variant: 'error', defaultValue: 'Помилка' } };
export const Disabled = { args: { disabled: true, placeholder: 'Недоступно' } };
