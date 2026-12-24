import '../ui.css';

function Spinner({ label = 'Завантаження...', size = 'medium' }) {
  return <span className={`ui-spinner-wrap ui-spinner-wrap--${size}`} role="status" aria-live="polite"><span className="ui-spinner" aria-hidden="true" />{label}</span>;
}
export default Spinner;
