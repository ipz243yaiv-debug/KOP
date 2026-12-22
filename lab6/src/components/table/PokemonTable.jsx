import { Link, useNavigate } from 'react-router';
import useDashboardData from '../../hooks/useDashboardData.js';
import FavoriteButton from '../favorites/FavoriteButton.jsx';
import EmptyState from '../common/EmptyState.jsx';
import ErrorMessage from '../common/ErrorMessage.jsx';
import Loader from '../common/Loader.jsx';
import './PokemonTable.css';
import Card from '../../ui/atoms/Card.jsx';
import Button from '../../ui/atoms/Button.jsx';
import Badge from '../../ui/atoms/Badge.jsx';
import Table from '../../ui/organisms/Table.jsx';

function PokemonTable() {
  const { data: pokemons, loading: isLoading, error, failedCount, retry: onRetry, generation } = useDashboardData();
  const navigate = useNavigate();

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
        <Table>
            <thead>
              <tr>
                <th>Покемон</th>
                <th>Обране</th>
                <th>Покоління</th>
                <th>Тип</th>
                <th>HP</th>
                <th>Атака</th>
                <th>Захист</th>
                <th>Зріст</th>
                <th>Вага</th>
              </tr>
            </thead>
            <tbody>
              {pokemons.map((pokemon) => (
                <tr key={pokemon.id} className="pokemon-row" onClick={(event) => {
                  if (!event.target.closest('a')) navigate(`/pokemon/${pokemon.id}`);
                }}>
                  <td>
                    <span className="pokemon-id">
                      #{String(pokemon.id).padStart(3, '0')}
                    </span>
                    <Link className="pokemon-link" to={`/pokemon/${pokemon.id}`}>{pokemon.name}</Link>
                  </td>
                  <td><FavoriteButton id={pokemon.id} name={pokemon.name} /></td>
                  <td>Gen {generation}</td>
                  <td>
                    {pokemon.types.map((type) => (
                      <Badge key={type}>{type}</Badge>
                    ))}
                  </td>
                  <td>{pokemon.hp}</td>
                  <td>{pokemon.attack}</td>
                  <td>{pokemon.defense}</td>
                  <td>{(pokemon.height / 10).toFixed(1)} м</td>
                  <td>{(pokemon.weight / 10).toFixed(1)} кг</td>
                </tr>
              ))}
            </tbody>
          </Table>
      )}
    </Card>
  );
}

export default PokemonTable;
