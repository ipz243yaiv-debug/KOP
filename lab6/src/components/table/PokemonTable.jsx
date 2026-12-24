import Card from '../../ui/atoms/Card.jsx';
import Button from '../../ui/atoms/Button.jsx';
import Badge from '../../ui/atoms/Badge.jsx';
import Table from '../../ui/organisms/Table.jsx';
import { Link, useNavigate } from 'react-router';
import useDashboardData from '../../hooks/useDashboardData.js';
import FavoriteButton from '../favorites/FavoriteButton.jsx';
import EmptyState from '../common/EmptyState.jsx';
import ErrorMessage from '../common/ErrorMessage.jsx';
import Loader from '../common/Loader.jsx';
import './PokemonTable.css';

function PokemonTable() {
  const { data: pokemons, loading: isLoading, error, failedCount, retry: onRetry, generation } = useDashboardData();
  const navigate = useNavigate();

  const columns = [
    {
      key: 'name',
      label: 'Покемон',
      render: (pokemon) => (
        <>
          <span className="pokemon-id">#{String(pokemon.id).padStart(3, '0')}</span>
          <Link className="pokemon-link" to={`/pokemon/${pokemon.id}`}>{pokemon.name}</Link>
        </>
      ),
    },
    {
      key: 'favorite',
      label: 'Обране',
      render: (pokemon) => <FavoriteButton id={pokemon.id} name={pokemon.name} />,
    },
    { key: 'generation', label: 'Покоління', render: () => 'Gen ' + generation },
    {
      key: 'types',
      label: 'Тип',
      render: (pokemon) => pokemon.types.map((type) => <Badge key={type}>{type}</Badge>),
    },
    { key: 'hp', label: 'HP' },
    { key: 'attack', label: 'Атака' },
    { key: 'defense', label: 'Захист' },
    { key: 'height', label: 'Зріст', render: (pokemon) => (pokemon.height / 10).toFixed(1) + ' м' },
    { key: 'weight', label: 'Вага', render: (pokemon) => (pokemon.weight / 10).toFixed(1) + ' кг' },
  ];

  return (
    <Card className="pokemon-widget">
      <div className="list-heading"><h2>Покемони покоління</h2></div>
      {isLoading && <Loader />}
      {failedCount > 0 && (
        <div role="status">
          <p>Не вдалося завантажити покемонів: {failedCount}. Показано доступні дані.</p>
          <Button variant="primary" onClick={onRetry}>Спробувати ще раз</Button>
        </div>
      )}
      {error ? (
        <ErrorMessage message={error} onRetry={onRetry} />
      ) : pokemons.length === 0 ? (
        !isLoading && <EmptyState>За вибраними фільтрами покемонів не знайдено.</EmptyState>
      ) : (
        <Table
          aria-label="Покемони покоління"
          columns={columns}
          rows={pokemons}
          onRowClick={(pokemon) => navigate(`/pokemon/${pokemon.id}`)}
        />
      )}
    </Card>
  );
}

export default PokemonTable;
