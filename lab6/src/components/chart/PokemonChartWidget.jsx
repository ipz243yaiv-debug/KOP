import { useMemo } from 'react';
import useDashboardStore from '../../store/useDashboardStore.js';
import useDashboardData from '../../hooks/useDashboardData.js';
import PokemonChart from './PokemonChart.jsx';
import './PokemonChart.css';
import Card from '../../ui/atoms/Card.jsx';
import Select from '../../ui/atoms/Select.jsx';
import FormField from '../../ui/molecules/FormField.jsx';

function PokemonChartWidget() {
  const { data: pokemons, loading: isLoading, error } = useDashboardData();
  const chartType = useDashboardStore((state) => state.chartType);
  const setChartType = useDashboardStore((state) => state.setChartType);

  const chartData = useMemo(() => {
    const counts = {};
    pokemons.forEach((pokemon) => {
      const type = pokemon.types[0];
      if (type) counts[type] = (counts[type] || 0) + 1;
    });
    return Object.keys(counts).sort().map((type) => ({ type, count: counts[type] }));
  }, [pokemons]);

  return (
    <Card className="chart-widget" aria-label="Розподіл покемонів за типами">
      <div className="chart-heading">
        <div><h2>Покемони за основним типом</h2><p>Дані відповідають поточній таблиці.</p></div>
        <FormField label="Тип графіка">
          <Select value={chartType} onChange={(event) => setChartType(event.target.value)}>
            <option value="bar">Стовпчиковий</option>
            <option value="pie">Круговий</option>
          </Select>
        </FormField>
      </div>
      {isLoading && <p>Дані оновлюються під час завантаження.</p>}
      {error ? <p>Графік недоступний через помилку завантаження.</p> : <PokemonChart data={chartData} type={chartType} />}
      <p className="chart-note">Кожен покемон враховується один раз за своїм основним типом.</p>
    </Card>
  );
}

export default PokemonChartWidget;
