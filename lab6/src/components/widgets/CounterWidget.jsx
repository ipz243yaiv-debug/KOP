import useDashboardStore from '../../store/useDashboardStore.js';
import './CounterWidget.css';
import Card from '../../ui/atoms/Card.jsx';
import Button from '../../ui/atoms/Button.jsx';

function CounterWidget() {
  const generation = useDashboardStore((state) => state.filters.generation);
  const setFilter = useDashboardStore((state) => state.setFilter);

  function decreaseGeneration() {
    setFilter('generation', Math.max(1, generation - 1));
  }

  function increaseGeneration() {
    setFilter('generation', Math.min(9, generation + 1));
  }

  function resetGeneration() {
    setFilter('generation', 1);
  }

  return (
    <Card className="widget-card">
      <div>
        <p className="eyebrow">Покоління</p>
        <h2>Обране покоління</h2>
      </div>
      <div className="stepper">
        <Button variant="icon"
          type="button"
          onClick={decreaseGeneration}
          disabled={generation === 1}
          aria-label="Попереднє покоління"
        >
          −
        </Button>
        <p className="generation-value">Gen {generation}</p>
        <Button
          variant="icon"
          type="button"
          onClick={increaseGeneration}
          disabled={generation === 9}
          aria-label="Наступне покоління"
        >
          +
        </Button>
      </div>
      <Button variant="text" type="button" onClick={resetGeneration}>
        Скинути до Gen 1
      </Button>
    </Card>
  );
}

export default CounterWidget;
