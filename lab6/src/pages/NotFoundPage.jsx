import { Link } from 'react-router';
import ToggleWidget from '../components/widgets/ToggleWidget.jsx';
import './PokemonDetailsPage.css';
import Card from '../ui/atoms/Card.jsx';

function NotFoundPage() {
  return (
    <>
      <Card className="details-card">
        <h2>Сторінку не знайдено</h2>
        <Link className="back-link" to="/">← На головну</Link>
      </Card>
      <section className="details-theme" aria-label="Налаштування теми"><ToggleWidget /></section>
    </>
  );
}

export default NotFoundPage;
