import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Calendar, TrendingUp, Droplets, Thermometer, Wind, Sun, CloudRain, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const Dashboard = () => {
  const cropData = [
    { name: 'Rice', yield: 3500, profit: 85, investment: 1500 },
    { name: 'Wheat', yield: 4200, profit: 78, investment: 1200 },
    { name: 'Tomato', yield: 25000, profit: 92, investment: 2500 },
    { name: 'Corn', yield: 8500, profit: 75, investment: 1800 }
  ];

  const landUsageData = [
    { name: 'Rice', value: 40, color: '#22C55E' },
    { name: 'Wheat', value: 30, color: '#3B82F6' },
    { name: 'Vegetables', value: 20, color: '#F59E0B' },
    { name: 'Fallow', value: 10, color: '#6B7280' }
  ];

  const profitTrend = [
    { month: 'Jan', profit: 6200 },
    { month: 'Feb', profit: 5800 },
    { month: 'Mar', profit: 7400 },
    { month: 'Apr', profit: 8200 },
    { month: 'May', profit: 8900 },
    { month: 'Jun', profit: 9500 },
  ];

  const tasks = [
    { id: 1, task: 'Water rice fields', priority: 'High', dueDate: 'Today', status: 'pending' },
    { id: 2, task: 'Apply fertilizer to wheat', priority: 'Medium', dueDate: 'Tomorrow', status: 'completed' },
    { id: 3, task: 'Harvest tomatoes', priority: 'High', dueDate: '2 days', status: 'pending' },
    { id: 4, task: 'Prepare land for next season', priority: 'Low', dueDate: '1 week', status: 'pending' },
    { id: 5, task: 'Check irrigation system', priority: 'Medium', dueDate: '3 days', status: 'pending' }
  ];

  const alerts = [
    { type: 'weather', message: 'Heavy rain expected in 2 days', severity: 'warning' },
    { type: 'pest', message: 'Aphid activity detected in tomato field', severity: 'high' },
    { type: 'irrigation', message: 'Water levels optimal', severity: 'info' }
  ];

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
                  <Sun className="h-5 w-5 mr-1" />
                  Partly Cloudy
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              <div className="flex items-center">
                <Thermometer className="h-6 w-6 mr-3 text-sky-200" />
                <div>
                  <div className="text-sm text-sky-200">Temperature</div>
                  <div className="font-semibold">22°C - 28°C</div>
                </div>
              </div>
              <div className="flex items-center">
                <Droplets className="h-6 w-6 mr-3 text-sky-200" />
                <div>
                  <div className="text-sm text-sky-200">Humidity</div>
                  <div className="font-semibold">65%</div>
                </div>
              </div>
              <div className="flex items-center">
                <Wind className="h-6 w-6 mr-3 text-sky-200" />
                <div>
                  <div className="text-sm text-sky-200">Wind Speed</div>
                  <div className="font-semibold">12 km/h</div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-white bg-opacity-20 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <CloudRain className="h-5 w-5 mr-2" />
                  <span className="font-medium">Example Forecast</span>
                </div>
                <span className="text-sm">Illustrative weather only</span>
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <h3 className="text-xl font-semibold text-forest-900 mb-4 flex items-center">
              <AlertTriangle className="h-6 w-6 mr-2 text-orange-600" />
              Sample Farm Alerts
            </h3>
            <div className="space-y-4">
              {alerts.map((alert, index) => (
                <div key={index} className={`p-3 rounded-xl border ${getAlertColor(alert.severity)}`}>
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
                <TrendingUp className="h-6 w-6 text-forest-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-earth-600 text-sm font-medium">Active Crops</p>
                <p className="text-3xl font-bold text-forest-900">4</p>
                <p className="text-blue-600 text-sm mt-1">Rice, Wheat, Tomato, Corn</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-earth-600 text-sm font-medium">Monthly Profit</p>
                <p className="text-3xl font-bold text-green-600">$9,520</p>
                <p className="text-green-600 text-sm mt-1">+12.3% from last month</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-earth-600 text-sm font-medium">Next Harvest</p>
                <p className="text-3xl font-bold text-forest-900">12 days</p>
                <p className="text-orange-600 text-sm mt-1">Tomatoes ready</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Calendar className="h-6 w-6 text-orange-600" />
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
              <LineChart data={profitTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #D1D5DB',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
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
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <h3 className="text-xl font-semibold text-forest-900 mb-4 flex items-center">
              <Clock className="h-6 w-6 mr-2" />
              Example Tasks
            </h3>
            <div className="space-y-4">
              {tasks.slice(0, 4).map((task) => (
                <div key={task.id} className="border-l-4 border-forest-500 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className={`font-medium ${task.status === 'completed' ? 'line-through text-gray-500' : 'text-forest-900'}`}>
                      {task.task}
                    </p>
                    {task.status === 'completed' ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-earth-600">Due: {task.dueDate}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-sm text-earth-600">Showing example tasks only</p>
          </div>
        </div>

        {/* Bottom Charts */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <h3 className="text-2xl font-semibold text-forest-900 mb-6">Crop Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cropData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #D1D5DB',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }} 
                />
                <Bar dataKey="yield" fill="#22C55E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-earth-200">
            <h3 className="text-2xl font-semibold text-forest-900 mb-6">Land Usage Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={landUsageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {landUsageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {landUsageData.map((item) => (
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