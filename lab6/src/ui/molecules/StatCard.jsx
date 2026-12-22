import Card from '../atoms/Card.jsx';
import '../atoms/ui.css';

function StatCard({ title, value, description, variant = 'default' }) {
  return <Card as="article" variant={variant} className="kpi-card"><p className="kpi-title">{title}</p><p className="kpi-value">{value}</p><p className="kpi-description">{description}</p></Card>;
}
export default StatCard;
