import { Wind, TrendingUp, MapPin, Brain, Shield, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-4 rounded-full shadow-xl">
              <Wind className="w-16 h-16 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            CleanSkAI
          </h1>
          <p className="text-2xl text-gray-600 mb-2">
            AI Pollution Source Mapping & Forecast System
          </p>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            An intelligent environmental platform that integrates real-time air quality, weather, satellite, and traffic data to detect, analyze, and forecast major contributors to urban air pollution.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <MapPin className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Real-Time Monitoring</h3>
            <p className="text-gray-600">
              Live AQI tracking across Delhi NCR zones with health-based color coding and instant alerts for severe pollution events.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="bg-cyan-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Brain className="w-8 h-8 text-cyan-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">AI Source Detection</h3>
            <p className="text-gray-600">
              Machine learning algorithms identify pollution contributors: traffic, construction, industries, crop burning, and dust.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="bg-green-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Predictive Forecasting</h3>
            <p className="text-gray-600">
              LSTM-based time-series models predict AQI trends for the next 24-72 hours with actionable insights.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-2xl p-12 text-white mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">How CleanSkAI Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">1</span>
              </div>
              <h4 className="font-semibold mb-2">Data Collection</h4>
              <p className="text-sm text-blue-100">
                Aggregate data from IoT sensors, satellites, weather APIs, and traffic systems
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">2</span>
              </div>
              <h4 className="font-semibold mb-2">AI Analysis</h4>
              <p className="text-sm text-blue-100">
                ML models correlate data to identify pollution sources and patterns
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">3</span>
              </div>
              <h4 className="font-semibold mb-2">Forecasting</h4>
              <p className="text-sm text-blue-100">
                Generate 24-72 hour AQI predictions using LSTM time-series models
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">4</span>
              </div>
              <h4 className="font-semibold mb-2">Action Plans</h4>
              <p className="text-sm text-blue-100">
                Deliver policy recommendations and improvement strategies
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Satellite Integration</h4>
                <p className="text-gray-600 text-sm">MODIS fire detection and Sentinel-2 construction site mapping for accurate source attribution</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Zap className="w-6 h-6 text-cyan-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Interactive Dashboard</h4>
                <p className="text-gray-600 text-sm">Leaflet.js heatmaps, Chart.js visualizations, and zone-based pollution tracking</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Brain className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">ML-Powered Attribution</h4>
                <p className="text-gray-600 text-sm">Random Forest and XGBoost models for pollution source classification</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <TrendingUp className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Policy Recommendations</h4>
                <p className="text-gray-600 text-sm">Data-driven enforcement strategies tailored to pollution source patterns</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-gray-600 mb-4">
            A smart decision-support system for authorities, researchers, and citizens
          </p>
          <div className="flex justify-center space-x-4 text-sm text-gray-500">
            <span className="bg-gray-100 px-4 py-2 rounded-full">Low-Cost & Scalable</span>
            <span className="bg-gray-100 px-4 py-2 rounded-full">Edge AI Ready</span>
            <span className="bg-gray-100 px-4 py-2 rounded-full">Open Data Compatible</span>
          </div>
        </div>
      </div>
    </div>
  );
}
