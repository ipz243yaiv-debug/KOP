import FormField from './FormField.jsx';

export default { title: 'UI/molecules/FormField', component: FormField };

export const Default = { args: { label: 'Назва', placeholder: 'Введіть назву' } };
export const Error = { args: { ...Default.args, error: 'Введіть назву' } };
export const Disabled = { args: { ...Default.args, disabled: true } };
export const Dropdown = {
  args: {
    label: 'Стан',
    options: [{ value: '', label: 'Усі' }, { value: 'new', label: 'Нові' }],
  },
};
