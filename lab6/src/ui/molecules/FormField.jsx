import Input from '../atoms/Input.jsx';
import Select from '../atoms/Select.jsx';

function FormField({ label, options, error, ...props }) {
  const variant = error ? 'error' : 'default';

  return (
    <label className="form-field">
      <span>{label}</span>
      {options ? (
        <Select {...props} variant={variant} aria-invalid={!!error}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </Select>
      ) : (
        <Input {...props} variant={variant} aria-invalid={!!error} />
      )}
      {error && <span className="ui-form-field--error" role="alert">{error}</span>}
    </label>
  );
}

export default FormField;
