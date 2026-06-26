import { useCallback, useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { fetchAnalytics } from '../api/employees.js';
import { getErrorMessage } from '../api/axios.js';
import { CHART_COLORS, STATUS_STYLES } from '../constants.js';
import { useAuth } from '../context/AuthContext.jsx';
import { ErrorState, LoadingState } from '../components/StateBlocks.jsx';
import StatCard from '../components/StatCard.jsx';

const ICONS = {
  users: 'M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4z',
  check: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  pause: 'M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z',
  building: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2M5 21H3m4-14h2m-2 4h2m-2 4h2m6-8h2m-2 4h2m-2 4h2',
};

const STATUS_FILL = {
  Active: '#10b981',
  Inactive: '#ef4444',
  'On Leave': '#f59e0b',
};

const ChartCard = ({ title, subtitle, children }) => (
  <div className="card p-5">
    <div className="mb-4">
      <h3 className="font-semibold text-slate-800">{title}</h3>
      {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
    </div>
    {children}
  </div>
);

export default function Analytics() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchAnalytics());
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <LoadingState label="Crunching the numbers…" />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  const activeRate = data.totalEmployees
    ? Math.round((data.activeEmployees / data.totalEmployees) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-sm text-slate-500">Here’s an overview of your workforce</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Employees" value={data.totalEmployees} icon={ICONS.users} accent="brand" />
        <StatCard
          label="Active Employees"
          value={data.activeEmployees}
          icon={ICONS.check}
          accent="green"
          hint={`${activeRate}% of workforce`}
        />
        <StatCard label="Inactive / Left" value={data.inactiveEmployees} icon={ICONS.pause} accent="red" />
        <StatCard label="Departments" value={data.departmentWise.length} icon={ICONS.building} accent="cyan" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Department-wise Count" subtitle="Number of employees in each department">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.departmentWise} margin={{ top: 8, right: 8, left: -16, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis
                dataKey="department"
                angle={-30}
                textAnchor="end"
                interval={0}
                height={60}
                tick={{ fontSize: 11, fill: '#64748b' }}
              />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip cursor={{ fill: '#f1f5f9' }} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {data.departmentWise.map((entry, i) => (
                  <Cell key={entry.department} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Employee Status Distribution" subtitle="Breakdown by current status">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.statusDistribution}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                label={({ status, count }) => `${status}: ${count}`}
                labelLine={false}
              >
                {data.statusDistribution.map((entry) => (
                  <Cell key={entry.status} fill={STATUS_FILL[entry.status] || '#94a3b8'} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Monthly Joined Employees"
          subtitle="Hiring trend over time"
        >
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.monthlyJoined} margin={{ top: 8, right: 16, left: -16, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis
                dataKey="label"
                angle={-30}
                textAnchor="end"
                interval={0}
                height={60}
                tick={{ fontSize: 11, fill: '#64748b' }}
              />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#6366f1"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#6366f1' }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Department Summary" subtitle="At-a-glance headcount">
          <div className="space-y-3">
            {data.departmentWise.map((d, i) => {
              const pct = data.totalEmployees ? (d.count / data.totalEmployees) * 100 : 0;
              return (
                <div key={d.department}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-slate-600">{d.department}</span>
                    <span className="font-medium text-slate-800">{d.count}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </ChartCard>
      </div>

      <div className="flex flex-wrap gap-2">
        {data.statusDistribution.map((s) => (
          <span
            key={s.status}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${
              STATUS_STYLES[s.status] || 'bg-slate-100 text-slate-700 ring-slate-600/20'
            }`}
          >
            {s.status}: {s.count}
          </span>
        ))}
      </div>
    </div>
  );
}
