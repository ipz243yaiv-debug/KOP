import '../ui.css';

function Input({ variant = 'default', className = '', ...props }) {
  return <input className={`ui-input ui-input--${variant} ${className}`} {...props} />;
}
export default Input;
