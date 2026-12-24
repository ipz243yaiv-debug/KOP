import '../ui.css';

function Card({ as: Tag = 'section', children, variant = 'default', className = '', ...props }) {
  return <Tag className={`ui-card ui-card--${variant} ${className}`} {...props}>{children}</Tag>;
}
export default Card;
