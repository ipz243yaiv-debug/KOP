import {
  Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts';

const colors = Array.from({ length: 8 }, (_, index) => `var(--chart-${index + 1})`);

function PokemonChart({ data, type }) {
  if (data.length === 0) return <p>Немає даних для графіка.</p>;

  return (
    <div className="chart-area">
      <div className="chart-canvas"><ResponsiveContainer width="100%" height="100%">
        {type === 'pie' ? (
          <PieChart>
            <Pie data={data} dataKey="count" nameKey="type" outerRadius="80%">
              {data.map((item, index) => <Cell key={item.type} fill={colors[index % colors.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        ) : (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="type" angle={-35} textAnchor="end" interval={0} height={65} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" name="Покемонів" fill="var(--chart-1)" />
          </BarChart>
        )}
      </ResponsiveContainer></div>
      {type === 'pie' && (
        <ul className="chart-legend">
          {data.map((item, index) => (
            <li key={item.type}><span className={`chart-color-${index % colors.length + 1}`} />{item.type}: {item.count}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PokemonChart;
