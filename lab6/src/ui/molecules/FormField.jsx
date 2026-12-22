import '../atoms/ui.css';

function FormField({ label, children, className = '', variant = 'default' }) {
  return <label className={`form-field ui-form-field--${variant} ${className}`}><span>{label}</span>{children}</label>;
}
export default FormField;
