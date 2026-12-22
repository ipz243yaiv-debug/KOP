import Badge from './Badge.jsx';

export default { title: 'UI/atoms/Badge', component: Badge, render: (args) => (<Badge {...args}>Позначка</Badge>) };

export const Neutral = {};
export const Primary = { args: { variant: 'primary' } };
export const Danger = { args: { variant: 'danger' } };
