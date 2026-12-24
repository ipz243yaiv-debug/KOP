import { useState } from 'react';
import FilterPanel from './FilterPanel.jsx';

const initialValues = { search: '', status: '' };

function Example(args) {
  const [values, setValues] = useState(initialValues);

  return (
    <FilterPanel
      {...args}
      values={values}
      onChange={(name, value) => setValues({ ...values, [name]: value })}
      onReset={() => setValues(initialValues)}
    />
  );
}

export default { title: 'UI/organisms/FilterPanel', component: FilterPanel, render: Example };

export const Default = {
  args: {
    title: 'Фільтри',
    eyebrow: 'Пошук',
    fields: [
      { name: 'search', label: 'Назва', type: 'search' },
      { name: 'status', label: 'Стан', options: [
        { value: '', label: 'Усі' },
        { value: 'new', label: 'Нові' },
      ] },
    ],
  },
};

export const Elevated = { args: { ...Default.args, variant: 'default' } };
