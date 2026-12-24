import '../ui.css';

function Select({ children, variant = 'default', className = '', ...props }) {
  return <select className={`ui-input ui-input--${variant} ${className}`} {...props}>{children}</select>;
}
export default Select;
