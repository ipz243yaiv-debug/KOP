import '../ui.css';

function Button({ children, variant = 'secondary',
                  size = 'medium', className = '',
                  type = 'button', ...props }) {
  return <button type={type} className={`ui-button ui-button--${variant} 
  ui-button--${size} ${className}`} {...props}>{children}</button>;
}
export default Button;
