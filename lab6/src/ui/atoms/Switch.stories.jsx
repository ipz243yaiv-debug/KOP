import { useState } from 'react';
import Switch from './Switch.jsx';

function Example(args) {
  const [checked, setChecked] = useState(args.checked || false);
  return <Switch {...args} checked={checked} onChange={() => setChecked(!checked)}>Увімкнути</Switch>;
}

export default { title: 'UI/atoms/Switch', component: Switch, render: (args) => <Example key={String(args.checked)} {...args} /> };
export const Off = { args: { checked: false } };
export const On = { args: { checked: true } };
export const Disabled = { args: { checked: false, disabled: true } };
