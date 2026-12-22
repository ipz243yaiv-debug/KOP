import FilterPanel from './FilterPanel.jsx';
import Button from '../atoms/Button.jsx';

export default { title: 'UI/organisms/FilterPanel', component: FilterPanel, render: (args) => (<FilterPanel {...args}><p>Поля фільтрів</p></FilterPanel>) };

export const Default = { args: { title: 'Фільтри', eyebrow: 'Пошук', actions: <Button size="small">Скинути</Button> } };
export const Elevated = { args: { ...Default.args, variant: 'default' } };
