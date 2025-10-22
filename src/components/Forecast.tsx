import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Brain, AlertTriangle, CheckCircle } from 'lucide-react';
import { forecastData } from '../data/mockData';
import { getAQIColor } from '../utils/aqiUtils';

export default function Forecast() {
  const trend = forecastData[forecastData.length - 1].aqi - forecastData[0].aqi;
  const trendDirection = trend < 0 ? 'improving' : 'worsening';

  const mlModels = [
    {
      name: 'LSTM Time-Series',
      accuracy: '89.5%',
      use: 'Short-term AQI prediction (24-72h)',
      status: 'Active',
    },
    {
      name: 'Random Forest',
      accuracy: '92.1%',
      use: 'Source attribution & classification',
      status: 'Active',
    },
    {
      name: 'XGBoost Regressor',
      accuracy: '90.8%',
      use: 'Multi-factor correlation analysis',
      status: 'Active',
    },
    {
      name: 'ARIMA',
      accuracy: '85.3%',
      use: 'Seasonal pattern detection',
      status: 'Active',
    },
  ];

  const forecastInsights = [
    {
      date: 'Oct 16, 2025',
      insight: 'AQI expected to reach hazardous levels (310). Implement emergency measures.',
      severity: 'critical',
    },
    {
      date: 'Oct 18-20, 2025',
      insight: 'Gradual improvement expected due to predicted wind speed increase (15 km/h).',
      severity: 'positive',
    },
    {
      date: 'Oct 21-22, 2025',
      insight: 'Potential spike risk if stubble burning continues in Punjab region.',
      severity: 'warning',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AI-Powered AQI Forecast</h1>
          <p className="text-gray-600">7-day pollution predictions using machine learning models</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">7-Day AQI Forecast</h2>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis />
                <Tooltip
                  labelFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  formatter={(value: number) => [value, 'AQI']}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="aqi"
                  stroke="#8B5CF6"
                  strokeWidth={3}
                  dot={{ fill: '#8B5CF6', r: 6 }}
                  activeDot={{ r: 8 }}
                  name="Predicted AQI"
                />
              </LineChart>
            </ResponsiveContainer>

            <div className={`mt-6 p-4 rounded-lg flex items-center space-x-3 ${
              trendDirection === 'improving' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
            }`}>
              <TrendingUp className={`w-6 h-6 ${trendDirection === 'improving' ? 'text-green-600 rotate-180' : 'text-red-600'}`} />
              <div>
                <p className={`font-semibold ${trendDirection === 'improving' ? 'text-green-900' : 'text-red-900'}`}>
                  7-Day Trend: {trendDirection === 'improving' ? 'Improving' : 'Worsening'}
                </p>
                <p className={`text-sm ${trendDirection === 'improving' ? 'text-green-700' : 'text-red-700'}`}>
                  {Math.abs(trend)} point {trendDirection === 'improving' ? 'decrease' : 'increase'} expected by Oct 20
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center space-x-3 mb-4">
                <Brain className="w-8 h-8" />
                <h2 className="text-xl font-bold">AI Forecast Engine</h2>
              </div>
              <p className="text-purple-100 mb-4">
                Machine learning models process 50+ parameters including weather, traffic, satellite data, and historical patterns.
              </p>
              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <p className="text-sm font-semibold mb-1">Model Ensemble</p>
                <p className="text-xs text-purple-100">LSTM + Random Forest + ARIMA</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Forecast Confidence</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">24-hour</span>
                    <span className="font-bold text-gray-900">89.5%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" style={{ width: '89.5%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">48-hour</span>
                    <span className="font-bold text-gray-900">82.3%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full" style={{ width: '82.3%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">72-hour</span>
                    <span className="font-bold text-gray-900">75.8%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full" style={{ width: '75.8%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Daily Forecast Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis />
                <Tooltip
                  labelFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                />
                <Legend />
                <Bar dataKey="aqi" fill="#8B5CF6" name="AQI Level" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Forecast Insights</h2>
            <div className="space-y-4">
              {forecastInsights.map((item, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-l-4 ${
                    item.severity === 'critical'
                      ? 'border-red-500 bg-red-50'
                      : item.severity === 'positive'
                      ? 'border-green-500 bg-green-50'
                      : 'border-yellow-500 bg-yellow-50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    {item.severity === 'critical' ? (
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    ) : item.severity === 'positive' ? (
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-semibold text-gray-900 text-sm mb-1">{item.date}</p>
                      <p className="text-sm text-gray-700">{item.insight}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Active ML Models</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mlModels.map((model, index) => (
              <div
                key={index}
                className="p-5 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <Brain className="w-6 h-6 text-blue-600" />
                  <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded">
                    {model.status}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{model.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{model.use}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Accuracy</span>
                  <span className="text-lg font-bold text-blue-600">{model.accuracy}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
