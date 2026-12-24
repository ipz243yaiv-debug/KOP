import FilterPanel from '../../ui/organisms/FilterPanel.jsx';
import Checkbox from '../../ui/atoms/Checkbox.jsx';
import useDashboardStore from '../../store/useDashboardStore.js';
import './PokemonFilters.css';

const pokemonTypes = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting',
  'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost',
  'dragon', 'dark', 'steel', 'fairy',
];

const fields = [
  { name: 'search', label: 'Пошук за назвою', type: 'search', placeholder: 'Наприклад, pikachu' },
  {
    name: 'type',
    label: 'Тип',
    options: [
      { value: '', label: 'Усі типи' },
      ...pokemonTypes.map((type) => ({ value: type, label: type })),
    ],
  },
  {
    name: 'sortBy',
    label: 'Сортування',
    options: [
      { value: 'name-asc', label: 'За ім’ям: А–Я' },
      { value: 'name-desc', label: 'За ім’ям: Я–А' },
      { value: 'attack-desc', label: 'За атакою: спадання' },
      { value: 'attack-asc', label: 'За атакою: зростання' },
    ],
  },
  {
    name: 'limit',
    label: 'Кількість результатів',
    options: [
      { value: 'all', label: 'Усі' },
      { value: '20', label: '20' },
      { value: '50', label: '50' },
    ],
  },
];

function PokemonFilters() {
  const filters = useDashboardStore((state) => state.filters);
  const setFilter = useDashboardStore((state) => state.setFilter);
  const resetFilters = useDashboardStore((state) => state.resetFilters);
  const favoritesCount = useDashboardStore((state) => state.favorites.length);

  return (
    <FilterPanel
      title="Пошук і фільтри"
      eyebrow="Керування вибіркою"
      fields={fields}
      values={filters}
      onChange={setFilter}
      onReset={resetFilters}
    >
      <label className="favorites-filter">
        <Checkbox checked={filters.onlyFavorites} onChange={(event) => setFilter('onlyFavorites', event.target.checked)} />
        Лише обрані у вибраному поколінні (усього обраних: {favoritesCount})
      </label>
    </FilterPanel>
  );
}

export default PokemonFilters;
