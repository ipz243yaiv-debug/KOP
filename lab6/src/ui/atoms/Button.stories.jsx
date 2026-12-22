import Button from './Button.jsx';

export default {
  title: 'UI/atoms/Button',
  component: Button,
  args: { children: 'Кнопка' },
  argTypes: {
    variant: { control: 'select', options: ['secondary', 'primary', 'text', 'icon'] },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
  },
};
export const Default = {};
export const Primary = { args: { variant: 'primary' } };
export const Text = { args: { variant: 'text' } };
export const Disabled = { args: { disabled: true } };
export const Large = { args: { size: 'large' } };
