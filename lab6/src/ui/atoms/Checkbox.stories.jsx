import Checkbox from './Checkbox.jsx';

export default { title: 'UI/atoms/Checkbox', component: Checkbox };
export const Default = {};
export const Checked = { args: { defaultChecked: true } };
export const Disabled = { args: { disabled: true } };
export const Danger = { args: { variant: 'danger', defaultChecked: true } };
