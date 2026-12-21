import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Calendar, TrendingUp, Droplets, Thermometer, Wind, Sun, CloudRain, AlertTriangle, CheckCircle, Circle, Clock } from 'lucide-react';

type CropMetricKey = 'yield' | 'profit' | 'investment';
type TaskStatusFilter = 'all' | 'pending' | 'completed';

interface SampleTask {
  id: number;
  task: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'pending' | 'completed';
}

const CROP_DATA = [
  { name: 'Rice', yield: 3500, profit: 85, investment: 1500 },
  { name: 'Wheat', yield: 4200, profit: 78, investment: 1200 },
  { name: 'Tomato', yield: 25000, profit: 92, investment: 2500 },
  { name: 'Corn', yield: 8500, profit: 75, investment: 1800 },
];

const CROP_METRICS: Record<CropMetricKey, { label: string; buttonLabel: string; color: string; formatValue: (val: number) => string }> = {
  yield: {
    label: 'Expected Yield (kg/ha)',
    buttonLabel: 'Yield',
    color: '#22C55E',
    formatValue: (val) => `${val.toLocaleString()} kg/ha`,
  },
  profit: {
    label: 'Profitability (%)',
    buttonLabel: 'Profitability',
    color: '#0EA5E9',
    formatValue: (val) => `${val}%`,
  },
  investment: {
    label: 'Est. Investment ($/ha)',
    buttonLabel: 'Investment',
    color: '#F59E0B',
    formatValue: (val) => `$${val.toLocaleString()}/ha`,
  },
};

const LAND_USAGE_DATA = [
  { name: 'Rice', value: 40, color: '#22C55E' },
  { name: 'Wheat', value: 30, color: '#3B82F6' },
  { name: 'Vegetables', value: 20, color: '#F59E0B' },
  { name: 'Fallow', value: 10, color: '#6B7280' },
];

const PROFIT_TREND = [
  { month: 'Jan', profit: 6200 },
  { month: 'Feb', profit: 5800 },
  { month: 'Mar', profit: 7400 },
  { month: 'Apr', profit: 8200 },
  { month: 'May', profit: 8900 },
  { month: 'Jun', profit: 9500 },
];

const INITIAL_TASKS: SampleTask[] = [
  { id: 1, task: 'Water rice fields', priority: 'High', dueDate: 'Today', status: 'pending' },
  { id: 2, task: 'Apply fertilizer to wheat', priority: 'Medium', dueDate: 'Tomorrow', status: 'completed' },
  { id: 3, task: 'Harvest tomatoes', priority: 'High', dueDate: '2 days', status: 'pending' },
  { id: 4, task: 'Prepare land for next season', priority: 'Low', dueDate: '1 week', status: 'pending' },
  { id: 5, task: 'Check irrigation system', priority: 'Medium', dueDate: '3 days', status: 'pending' },
];

const ALERTS = [
  { type: 'weather', message: 'Heavy rain expected in 2 days', severity: 'warning' },
  { type: 'pest', message: 'Aphid activity detected in tomato field', severity: 'high' },
  { type: 'irrigation', message: 'Water levels optimal', severity: 'info' },
];

const Dashboard = () => {
  const [selectedMetric, setSelectedMetric] = useState<CropMetricKey>('yield');
  const [tasks, setTasks] = useState<SampleTask[]>(() => INITIAL_TASKS);
  const [taskFilter, setTaskFilter] = useState<TaskStatusFilter>('all');

  const activeMetric = CROP_METRICS[selectedMetric];
  const latestProfit = PROFIT_TREND[PROFIT_TREND.length - 1].profit;
  const previousProfit = PROFIT_TREND[PROFIT_TREND.length - 2].profit;
  const monthlyChangePct = (((latestProfit - previousProfit) / previousProfit) * 100).toFixed(1);

  const pendingTaskCount = tasks.filter((task) => task.status === 'pending').length;
  const completedTaskCount = tasks.length - pendingTaskCount;
  const visibleTasks = tasks.filter((task) => taskFilter === 'all' || task.status === taskFilter);
  const isTasksModified = tasks.some((task, index) => task.status !== INITIAL_TASKS[index].status);

  const toggleTaskStatus = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed' }
          : task,
      ),
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-600 bg-red-100 border-red-200';
      case 'Medium': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'Low': return 'text-green-600 bg-green-100 border-green-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100 border-red-200';
      case 'warning': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'info': return 'text-blue-600 bg-blue-100 border-blue-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-forest-50 to-earth-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <h1 className="text-4xl font-bold text-forest-900">Sample Farm Dashboard</h1>
              <p className="text-earth-600 mt-2 text-lg">Explore example farm-planning charts and indicators.</p>
            </div>
          </div>
        </div>

        <div role="note" className="mb-8 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
          Demonstration data only: this dashboard is not connected to live weather, farm records, crop alerts, or market prices.
        </div>

        {/* Weather & Alerts Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Weather Widget */}
          <div className="lg:col-span-2 bg-gradient-to-r from-sky-500 to-sky-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Sample Weather</h2>
                <p className="text-sky-100">Perfect conditions for fieldwork</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold">28°C</div>
                <div className="text-sky-200 flex items-center">
                  <Sun className="h-5 w-5 mr-1" aria-hidden="true" />
                  Partly Cloudy
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="flex items-center">
                <Thermometer className="h-6 w-6 mr-3 text-sky-200" aria-hidden="true" />
                <div>
                  <div className="text-sm text-sky-200">Temperature</div>
                  <div className="font-semibold">22°C - 28°C</div>
                </div>
              </div>
              <div className="flex items-center">
                <Droplets className="h-6 w-6 mr-3 text-sky-200" aria-hidden="true" />
                <div>
                  <div className="text-sm text-sky-200">Humidity</div>
                  <div className="font-semibold">65%</div>
                </div>
              </div>
              <div className="flex items-center">
                <Wind className="h-6 w-6 mr-3 text-sky-200" aria-hidden="true" />
                <div>
                  <div className="text-sm text-sky-200">Wind Speed</div>
                  <div className="font-semibold">12 km/h</div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white bg-opacity-20 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <CloudRain className="h-5 w-5 mr-2" aria-hidden="true" />
                  <span className="font-medium">Example Forecast</span>
                </div>
                <span className="text-sm">Illustrative weather only</span>
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <h3 className="text-xl font-semibold text-forest-900 mb-4 flex items-center">
              <AlertTriangle className="h-6 w-6 mr-2 text-orange-600" aria-hidden="true" />
              Sample Farm Alerts
            </h3>
            <div className="space-y-4">
              {ALERTS.map((alert) => (
                <div key={alert.message} className={`p-3 rounded-xl border ${getAlertColor(alert.severity)}`}>
                  <p className="text-sm font-medium">{alert.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-earth-600 text-sm font-medium">Total Land</p>
                <p className="text-3xl font-bold text-forest-900">15.2 ha</p>
                <p className="text-green-600 text-sm mt-1">+2.1 ha this year</p>
              </div>
              <div className="w-12 h-12 bg-forest-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-forest-600" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-earth-600 text-sm font-medium">Active Crops</p>
                <p className="text-3xl font-bold text-forest-900">{CROP_DATA.length}</p>
                <p className="text-blue-600 text-sm mt-1">{CROP_DATA.map((c) => c.name).join(', ')}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Calendar className="h-6 w-6 text-blue-600" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-earth-600 text-sm font-medium">Monthly Profit</p>
                <p className="text-3xl font-bold text-green-600">${latestProfit.toLocaleString()}</p>
                <p className="text-green-600 text-sm mt-1">+{monthlyChangePct}% from last month</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-earth-600 text-sm font-medium">Open Tasks</p>
                <p className="text-3xl font-bold text-forest-900">{pendingTaskCount}</p>
                <p className="text-orange-600 text-sm mt-1">{completedTaskCount} of {tasks.length} completed</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Clock className="h-6 w-6 text-orange-600" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts and Tasks */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Profit Trend */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <h3 className="text-2xl font-semibold text-forest-900 mb-6">Profit Trend (6 Months)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={PROFIT_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Profit']}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #D1D5DB',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="profit"
                  stroke="#22C55E"
                  strokeWidth={3}
                  dot={{ fill: '#22C55E', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Tasks */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="text-xl font-semibold text-forest-900 flex items-center">
                <Clock className="h-6 w-6 mr-2" aria-hidden="true" />
                Example Tasks
              </h3>
              {isTasksModified && (
                <button
                  type="button"
                  onClick={() => setTasks(INITIAL_TASKS)}
                  className="text-xs font-medium text-forest-700 hover:text-forest-900 underline"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex gap-2 mb-4" role="group" aria-label="Filter example tasks">
              {(
                [
                  { id: 'all', label: `All (${tasks.length})` },
                  { id: 'pending', label: `Pending (${pendingTaskCount})` },
                  { id: 'completed', label: `Done (${completedTaskCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={taskFilter === tab.id}
                  onClick={() => setTaskFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    taskFilter === tab.id
                      ? 'bg-forest-600 text-white'
                      : 'bg-earth-100 text-earth-700 hover:bg-earth-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="space-y-3 flex-1">
              {visibleTasks.length > 0 ? (
                visibleTasks.map((task) => {
                  const isDone = task.status === 'completed';
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleTaskStatus(task.id)}
                      aria-pressed={isDone}
                      className="w-full text-left border-l-4 border-forest-500 pl-3 pr-2 py-1.5 rounded-r-lg hover:bg-forest-50 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className={`font-medium text-sm ${isDone ? 'line-through text-gray-500' : 'text-forest-900'}`}>
                          {task.task}
                        </span>
                        {isDone ? (
                          <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" aria-hidden="true" />
                        ) : (
                          <span className="inline-flex items-center gap-1.5 flex-shrink-0">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                              {task.priority}
                            </span>
                            <Circle className="h-4 w-4 text-earth-400" aria-hidden="true" />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-earth-600">Due: {task.dueDate}</p>
                    </button>
                  );
                })
              ) : (
                <p className="text-sm text-earth-600 py-4 text-center">
                  No tasks in this view.
                </p>
              )}
            </div>
            <p className="mt-4 text-center text-xs text-earth-600">Click any example task to toggle completion</p>
          </div>
        </div>

        {/* Bottom Charts */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-2xl font-semibold text-forest-900">Crop Performance</h3>
                <p className="text-sm text-earth-600">{activeMetric.label}</p>
              </div>
              <div className="flex rounded-xl bg-earth-100 p-1" role="group" aria-label="Select crop metric">
                {(Object.keys(CROP_METRICS) as CropMetricKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={selectedMetric === key}
                    onClick={() => setSelectedMetric(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      selectedMetric === key
                        ? 'bg-white text-forest-900 shadow-sm'
                        : 'text-earth-700 hover:text-forest-900'
                    }`}
                  >
                    {CROP_METRICS[key].buttonLabel}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={CROP_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  formatter={(value) => [activeMetric.formatValue(Number(value)), activeMetric.buttonLabel]}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #D1D5DB',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                  }}
                />
                <Bar dataKey={selectedMetric} fill={activeMetric.color} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <h3 className="text-2xl font-semibold text-forest-900 mb-6">Land Usage Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={LAND_USAGE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {LAND_USAGE_DATA.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${Number(value)}%`, 'Share']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {LAND_USAGE_DATA.map((item) => (
                <div key={item.name} className="flex items-center">
                  <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-earth-600">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;