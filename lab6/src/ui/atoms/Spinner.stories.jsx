import Spinner from './Spinner.jsx';

export default { title: 'UI/atoms/Spinner', component: Spinner, render: (args) => (<Spinner {...args} />) };

export const Default = {};
export const Small = { args: { size: 'small', label: 'Зачекайте...' } };
