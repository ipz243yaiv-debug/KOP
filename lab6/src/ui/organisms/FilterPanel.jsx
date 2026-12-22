import Card from '../atoms/Card.jsx';
import '../atoms/ui.css';

function FilterPanel({ title, eyebrow, actions, children, className = '', variant = 'outlined', onSubmit }) {
  return <Card as="form" variant={variant} className={`filters-panel ${className}`} onSubmit={onSubmit}><div className="filters-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{actions}</div>{children}</Card>;
}
export default FilterPanel;
