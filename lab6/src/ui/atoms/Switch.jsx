import '../ui.css';

function Switch({ checked, onChange, children, disabled = false, size = 'medium' }) {
  return <button type="button" role="switch" aria-checked={checked} disabled={disabled} onClick={onChange} className={`ui-switch ui-switch--${size} ${checked ? 'is-active' : ''}`}><span className="ui-switch-knob" aria-hidden="true" /><span>{children}</span></button>;
}
export default Switch;
