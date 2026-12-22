import useDashboardStore from '../../store/useDashboardStore.js';
import './PokemonFilters.css';
import FilterPanel from '../../ui/organisms/FilterPanel.jsx';
import FormField from '../../ui/molecules/FormField.jsx';
import Button from '../../ui/atoms/Button.jsx';
import Input from '../../ui/atoms/Input.jsx';
import Checkbox from '../../ui/atoms/Checkbox.jsx';
import Select from '../../ui/atoms/Select.jsx';

const pokemonTypes = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting',
  'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost',
  'dragon', 'dark', 'steel', 'fairy',
];

function PokemonFilters() {
  const filters = useDashboardStore((state) => state.filters);
  const setFilter = useDashboardStore((state) => state.setFilter);
  const resetFilters = useDashboardStore((state) => state.resetFilters);
  const favoritesCount = useDashboardStore((state) => state.favorites.length);

  return (
    <FilterPanel title="Пошук і фільтри" eyebrow="Керування вибіркою" onSubmit={(event) => event.preventDefault()} actions={<Button size="small" onClick={resetFilters}>Скинути фільтри</Button>}>
      <div className="filters-fields">
        <FormField className="search-field" label="Пошук за назвою">
          <Input type="search" value={filters.search} onChange={(event) => setFilter('search', event.target.value)} placeholder="Наприклад, pikachu" />
        </FormField>
        <FormField label="Тип">
          <Select value={filters.type} onChange={(event) => setFilter('type', event.target.value)}>
            <option value="">Усі типи</option>
            {pokemonTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </Select>
        </FormField>
        <FormField label="Сортування">
          <Select value={filters.sortBy} onChange={(event) => setFilter('sortBy', event.target.value)}>
            <option value="name-asc">За ім’ям: А–Я</option>
            <option value="name-desc">За ім’ям: Я–А</option>
            <option value="attack-desc">За атакою: спадання</option>
            <option value="attack-asc">За атакою: зростання</option>
          </Select>
        </FormField>
        <FormField label="Кількість результатів">
          <Select value={filters.limit} onChange={(event) => setFilter('limit', event.target.value)}>
            <option value="all">Усі</option><option value="20">20</option><option value="50">50</option>
          </Select>
        </FormField>
      </div>
      <label className="favorites-filter">
        <Checkbox checked={filters.onlyFavorites} onChange={(event) => setFilter('onlyFavorites', event.target.checked)} />
        Лише обрані у вибраному поколінні (усього обраних: {favoritesCount})
      </label>
    </FilterPanel>
  );
}

export default PokemonFilters;
