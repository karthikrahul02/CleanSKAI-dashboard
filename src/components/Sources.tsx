import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Satellite, CheckCircle, AlertCircle } from 'lucide-react';
import { pollutionSources } from '../data/mockData';

export default function Sources() {
  const chartData = pollutionSources.map(source => ({
    name: source.name,
    value: source.percentage,
    color: source.color,
  }));

  const actionRecommendations = [
    {
      source: 'Vehicular Traffic',
      action: 'Implement odd-even vehicle restrictions immediately',
      priority: 'Critical',
      status: 'pending',
    },
    {
      source: 'Construction Dust',
      action: 'Suspend non-essential construction for 7 days',
      priority: 'High',
      status: 'pending',
    },
    {
      source: 'Industrial Emissions',
      action: 'Mandate emission controls at 340+ industrial units',
      priority: 'High',
      status: 'pending',
    },
    {
      source: 'Crop Burning',
      action: 'Deploy bio-decomposer spray in surrounding states',
      priority: 'Medium',
      status: 'in-progress',
    },
    {
      source: 'Dust Control',
      action: 'Increase water sprinkling and mechanical sweeping',
      priority: 'Medium',
      status: 'pending',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-cyan-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Pollution Source Attribution</h1>
          <p className="text-gray-600">AI-powered analysis of pollution contributors with satellite validation</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Source Contribution Analysis</h2>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Detection Methods</h2>
            <div className="space-y-4">
              {pollutionSources.map((source, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg border-l-4 transition-all hover:shadow-md"
                  style={{ borderColor: source.color, backgroundColor: `${source.color}10` }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-gray-900">{source.name}</h3>
                    <span
                      className="text-lg font-bold text-white px-3 py-1 rounded-lg"
                      style={{ backgroundColor: source.color }}
                    >
                      {source.percentage}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{source.description}</p>
                  <div className="flex items-start space-x-2">
                    <Satellite className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-gray-600">{source.detectionMethod}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-6">Satellite Detection Summary</h2>
            <div className="space-y-4">
              <div className="bg-white bg-opacity-20 rounded-lg p-5">
                <div className="flex items-center space-x-3 mb-2">
                  <Satellite className="w-6 h-6" />
                  <h3 className="font-bold text-lg">MODIS Fire Detection</h3>
                </div>
                <p className="text-blue-100 mb-3">
                  Active thermal anomaly detection from NASA's MODIS satellites
                </p>
                <div className="bg-white bg-opacity-30 rounded p-3">
                  <p className="text-sm font-semibold">1,240 fire incidents detected</p>
                  <p className="text-xs text-blue-100">In Punjab, Haryana, and UP (last 48 hours)</p>
                </div>
              </div>

              <div className="bg-white bg-opacity-20 rounded-lg p-5">
                <div className="flex items-center space-x-3 mb-2">
                  <Satellite className="w-6 h-6" />
                  <h3 className="font-bold text-lg">Sentinel-2 Construction Mapping</h3>
                </div>
                <p className="text-blue-100 mb-3">
                  High-resolution optical imagery for construction site identification
                </p>
                <div className="bg-white bg-opacity-30 rounded p-3">
                  <p className="text-sm font-semibold">850+ active construction sites</p>
                  <p className="text-xs text-blue-100">Verified through multi-spectral analysis</p>
                </div>
              </div>

              <div className="bg-white bg-opacity-20 rounded-lg p-5">
                <div className="flex items-center space-x-3 mb-2">
                  <Satellite className="w-6 h-6" />
                  <h3 className="font-bold text-lg">Traffic Density Analysis</h3>
                </div>
                <p className="text-blue-100 mb-3">
                  Real-time vehicle counting using Google Maps API and IoT sensors
                </p>
                <div className="bg-white bg-opacity-30 rounded p-3">
                  <p className="text-sm font-semibold">12M+ registered vehicles</p>
                  <p className="text-xs text-blue-100">Peak traffic density: 85% capacity</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Automated Action Recommendations</h2>
            <div className="space-y-4">
              {actionRecommendations.map((item, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-l-4 ${
                    item.priority === 'Critical'
                      ? 'border-red-500 bg-red-50'
                      : item.priority === 'High'
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-yellow-500 bg-yellow-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-bold text-gray-900">{item.source}</h3>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded ${
                            item.priority === 'Critical'
                              ? 'bg-red-200 text-red-800'
                              : item.priority === 'High'
                              ? 'bg-orange-200 text-orange-800'
                              : 'bg-yellow-200 text-yellow-800'
                          }`}
                        >
                          {item.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{item.action}</p>
                    </div>
                    {item.status === 'in-progress' ? (
                      <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    ) : (
                      <CheckCircle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-600">
                      Status: {item.status === 'in-progress' ? 'In Progress' : 'Pending Enforcement'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-900">
                <strong>AI Confidence Level:</strong> 94.2% - High accuracy based on multi-source data correlation
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">ML Model Performance</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
              <p className="text-3xl font-bold text-blue-600 mb-2">94.2%</p>
              <p className="text-sm text-gray-600">Source Attribution Accuracy</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
              <p className="text-3xl font-bold text-green-600 mb-2">91.8%</p>
              <p className="text-sm text-gray-600">Satellite Detection Match</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg">
              <p className="text-3xl font-bold text-orange-600 mb-2">89.5%</p>
              <p className="text-sm text-gray-600">Forecast Precision (24h)</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
              <p className="text-3xl font-bold text-purple-600 mb-2">Real-Time</p>
              <p className="text-sm text-gray-600">Data Processing Speed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
