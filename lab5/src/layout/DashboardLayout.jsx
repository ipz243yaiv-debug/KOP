import useDebounce from '../hooks/useDebounce.js';
import usePokemonData from '../hooks/usePokemonData.js';
import useDashboardStore from '../store/useDashboardStore.js';
import PokemonChartWidget from '../components/chart/PokemonChartWidget.jsx';
import CounterWidget from '../components/widgets/CounterWidget.jsx';
import PokemonFilters from '../components/filters/PokemonFilters.jsx';
import KpiSection from '../components/kpi/KpiSection.jsx';
import PokemonTable from '../components/table/PokemonTable.jsx';
import ToggleWidget from '../components/widgets/ToggleWidget.jsx';

function DashboardLayout() {
  const filters = useDashboardStore((state) => state.filters);
  const debouncedFilters = useDebounce(filters, 400);
  usePokemonData(debouncedFilters.generation);
  return (
    <>
      <PokemonFilters />
      <KpiSection />

      <section className="widget-grid" aria-label="Віджети">
        <CounterWidget />
        <ToggleWidget />
      </section>

      <PokemonChartWidget />

      <PokemonTable />
    </>
  );
}

export default DashboardLayout;
