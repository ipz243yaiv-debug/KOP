import FormField from './FormField.jsx';
import Input from '../atoms/Input.jsx';

export default { title: 'UI/molecules/FormField', component: FormField, render: (args) => (<FormField {...args}><Input placeholder="Назва" /></FormField>) };

export const Default = { args: { label: 'Назва' } };
export const Error = { args: { label: 'Назва', variant: 'error' } };
