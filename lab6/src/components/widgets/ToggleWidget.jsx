import Card from '../../ui/atoms/Card.jsx';
import Switch from '../../ui/atoms/Switch.jsx';
import useDashboardStore from '../../store/useDashboardStore.js';
import './ToggleWidget.css';

function ToggleWidget() {
    const isDarkTheme = useDashboardStore((state) => state.isDarkTheme);
    const toggleTheme = useDashboardStore((state) => state.toggleTheme);
    const themeName = isDarkTheme ? 'Темна' : 'Світла';
    return (
        <Card className="widget-card">
            <div>
                <p className="eyebrow">Налаштування</p>
                <h2>Тема інтерфейсу</h2>
            </div>
            <div className="theme-display">
                <span className="theme-name">{themeName}</span>
                <span className="theme-label">тема</span>
            </div>
            <Switch checked={isDarkTheme} onChange={toggleTheme} size="small">
                {isDarkTheme ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
            </Switch>
        </Card>
    );
}

export default ToggleWidget;
