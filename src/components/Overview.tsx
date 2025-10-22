import { useState } from 'react';
import { AlertTriangle, Thermometer, Droplets, Wind, Eye } from 'lucide-react';
import { delhiZones, currentWeather } from '../data/mockData';
import { getHealthAdvice } from '../utils/aqiUtils';

export default function Overview() {
  const [selectedZone, setSelectedZone] = useState(delhiZones[0]);
  const maxAQI = Math.max(...delhiZones.map(z => z.aqi));
  const severeZones = delhiZones.filter(z => z.aqi > 300);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Real-Time AQI Overview</h1>
          <p className="text-gray-600">Live air quality monitoring across Delhi NCR zones</p>
        </div>

        {severeZones.length > 0 && (
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg mb-8 shadow-md">
            <div className="flex items-start">
              <AlertTriangle className="w-6 h-6 text-red-500 mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold text-red-900 mb-1">Severe Pollution Alert</h3>
                <p className="text-red-800">
                  <strong>{severeZones.length}</strong> zone(s) reporting hazardous air quality levels (AQI {'>'}300).
                  Health warning in effect: Everyone should avoid all outdoor exertion.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Delhi NCR Zones</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {delhiZones.map((zone) => (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZone(zone)}
                    className={`text-left p-5 rounded-xl transition-all ${
                      selectedZone.id === zone.id
                        ? 'ring-4 ring-blue-400 shadow-lg scale-105'
                        : 'hover:shadow-md'
                    }`}
                    style={{ backgroundColor: `${zone.color}15`, borderLeft: `6px solid ${zone.color}` }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-900 text-lg">{zone.name}</h3>
                      <span
                        className="text-2xl font-bold px-3 py-1 rounded-lg text-white"
                        style={{ backgroundColor: zone.color }}
                      >
                        {zone.aqi}
                      </span>
                    </div>
                    <p className="text-sm font-semibold" style={{ color: zone.color }}>
                      {zone.category}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Selected Zone Details</h2>
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-xl border-l-4" style={{ borderColor: selectedZone.color }}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{selectedZone.name}</h3>
                    <p className="text-gray-600">Live Air Quality Index</p>
                  </div>
                  <div className="text-right">
                    <div className="text-5xl font-bold text-white px-6 py-3 rounded-xl shadow-lg" style={{ backgroundColor: selectedZone.color }}>
                      {selectedZone.aqi}
                    </div>
                    <p className="text-sm font-semibold mt-2" style={{ color: selectedZone.color }}>
                      {selectedZone.category}
                    </p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Health Advisory</h4>
                  <p className="text-gray-700">{getHealthAdvice(selectedZone.aqi)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Current Weather</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Thermometer className="w-6 h-6 text-orange-600" />
                    <span className="font-medium text-gray-700">Temperature</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">{currentWeather.temperature}°C</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Droplets className="w-6 h-6 text-blue-600" />
                    <span className="font-medium text-gray-700">Humidity</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">{currentWeather.humidity}%</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Wind className="w-6 h-6 text-green-600" />
                    <span className="font-medium text-gray-700">Wind Speed</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">{currentWeather.windSpeed} km/h</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Eye className="w-6 h-6 text-purple-600" />
                    <span className="font-medium text-gray-700">Visibility</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">{currentWeather.visibility} km</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-3">Satellite Integration</h3>
              <div className="bg-white bg-opacity-20 rounded-lg p-4 mb-3">
                <p className="text-sm font-medium mb-1">MODIS Fire Detection</p>
                <p className="text-xs text-blue-100">Active monitoring of crop burning</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <p className="text-sm font-medium mb-1">Sentinel-2 Imagery</p>
                <p className="text-xs text-blue-100">Construction site mapping active</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Quick Stats</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Average AQI (NCR)</span>
                    <span className="font-bold text-gray-900">
                      {Math.round(delhiZones.reduce((sum, z) => sum + z.aqi, 0) / delhiZones.length)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-red-500 to-purple-600 h-2 rounded-full"
                      style={{ width: '75%' }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Worst Zone</span>
                    <span className="font-bold text-gray-900">
                      {delhiZones.find(z => z.aqi === maxAQI)?.name.split(' ')[0]}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
