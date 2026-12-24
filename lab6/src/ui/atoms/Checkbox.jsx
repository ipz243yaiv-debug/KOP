import '../ui.css';

function Checkbox({ variant = 'default', className = '', ...props }) {
  return <input type="checkbox" className={`ui-checkbox ui-checkbox--${variant} ${className}`} {...props} />;
}
export default Checkbox;
