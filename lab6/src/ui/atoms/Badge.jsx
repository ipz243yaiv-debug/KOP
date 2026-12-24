import '../ui.css';

function Badge({ children, variant = 'neutral', className = '', ...props }) {
  return <span className={`ui-badge ui-badge--${variant} ${className}`} {...props}>{children}</span>;
}
export default Badge;
