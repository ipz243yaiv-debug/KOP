import Card from '../atoms/Card.jsx';
import Button from '../atoms/Button.jsx';
import FormField from '../molecules/FormField.jsx';
import './FilterPanel.css';

function FilterPanel({ title, eyebrow, fields, values, onChange, onReset, children, variant = 'outlined' }) {
  return (
    <Card as="form" variant={variant} className="filters-panel" onSubmit={(event) => event.preventDefault()}>
      <div className="filters-heading">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
        </div>
        {onReset && <Button size="small" onClick={onReset}>Скинути фільтри</Button>}
      </div>
      <div className="filters-fields">
        {fields.map((field) => (
          <FormField
            key={field.name}
            {...field}
            value={values[field.name]}
            onChange={(event) => onChange(field.name, event.target.value)}
          />
        ))}
      </div>
      {children}
    </Card>
  );
}

export default FilterPanel;
