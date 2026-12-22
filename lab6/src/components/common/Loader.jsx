import Spinner from '../../ui/atoms/Spinner.jsx';

function Loader() {
  return <div className="empty-state"><Spinner label="Завантаження покемонів..." /></div>;
}
export default Loader;
