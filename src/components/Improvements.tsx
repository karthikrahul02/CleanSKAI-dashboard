import { Car, HardHat, Factory, Bus, Droplets, Trees, Wheat, Wind, Home, IndianRupee, LucideIcon } from 'lucide-react';
import { improvementMethods } from '../data/mockData';

const iconMap: Record<string, LucideIcon> = {
  Car,
  HardHat,
  Factory,
  Bus,
  Droplets,
  Trees,
  Wheat,
  Wind,
  Home,
  IndianRupee,
};

export default function Improvements() {
  const impactColors = {
    High: { bg: 'bg-green-50', border: 'border-green-500', text: 'text-green-700', badge: 'bg-green-100 text-green-800' },
    Medium: { bg: 'bg-yellow-50', border: 'border-yellow-500', text: 'text-yellow-700', badge: 'bg-yellow-100 text-yellow-800' },
    Low: { bg: 'bg-orange-50', border: 'border-orange-500', text: 'text-orange-700', badge: 'bg-orange-100 text-orange-800' },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Air Quality Improvement Methods</h1>
          <p className="text-gray-600">Evidence-based strategies to reduce urban air pollution and improve public health</p>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg p-8 text-white mb-8">
          <h2 className="text-2xl font-bold mb-4">Multi-Pronged Approach Required</h2>
          <p className="text-green-100 mb-6">
            Addressing Delhi's air quality crisis requires simultaneous action across multiple sectors. These methods are designed to target the five major pollution sources identified by CleanSkAI's AI analysis.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <p className="text-2xl font-bold mb-1">10</p>
              <p className="text-sm text-green-100">Actionable Strategies</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <p className="text-2xl font-bold mb-1">30-40%</p>
              <p className="text-sm text-green-100">Potential AQI Reduction</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <p className="text-2xl font-bold mb-1">1-3 Months</p>
              <p className="text-sm text-green-100">Average Implementation Time</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {improvementMethods.map((method, index) => {
            const Icon = iconMap[method.icon];
            const colors = impactColors[method.impact];

            return (
              <div
                key={index}
                className={`${colors.bg} border-l-4 ${colors.border} rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`${colors.badge} p-3 rounded-lg`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{method.title}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${colors.badge}`}>
                          {method.impact} Impact
                        </span>
                        <span className="text-xs font-medium text-gray-600">
                          {method.timeline}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{method.description}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Immediate Actions (0-7 Days)</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Odd-Even Vehicle Rationing</p>
                  <p className="text-xs text-gray-600">Reduce traffic emissions by 35-40%</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Construction Suspension</p>
                  <p className="text-xs text-gray-600">Halt non-essential projects immediately</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Water Sprinkling</p>
                  <p className="text-xs text-gray-600">Deploy water tankers across NCR</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Work-From-Home Mandate</p>
                  <p className="text-xs text-gray-600">50% workforce to work remotely</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Short-Term Plans (1-3 Months)</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Industrial Emission Controls</p>
                  <p className="text-xs text-gray-600">Mandate cleaner fuels at 340+ units</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Public Transport Enhancement</p>
                  <p className="text-xs text-gray-600">Add 500+ electric buses to fleet</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Air Purification Towers</p>
                  <p className="text-xs text-gray-600">Deploy AI-powered HEPA systems</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Real-Time Pollution Tax</p>
                  <p className="text-xs text-gray-600">Dynamic congestion pricing system</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Long-Term Solutions (6-12 Months)</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Green Cover Enhancement</p>
                  <p className="text-xs text-gray-600">Plant 1M+ trees and vertical gardens</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Crop Residue Management</p>
                  <p className="text-xs text-gray-600">Bio-decomposer distribution program</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Urban Forest Development</p>
                  <p className="text-xs text-gray-600">Create natural air filtration zones</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Infrastructure Overhaul</p>
                  <p className="text-xs text-gray-600">Sustainable city planning initiatives</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Expected Impact Analysis</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">By Pollution Source</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">Vehicular Traffic (35%)</span>
                    <span className="font-bold text-gray-900">-40% reduction</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">Construction Dust (22%)</span>
                    <span className="font-bold text-gray-900">-50% reduction</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full" style={{ width: '50%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">Industrial Emissions (18%)</span>
                    <span className="font-bold text-gray-900">-30% reduction</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-600 h-3 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">Crop Burning (15%)</span>
                    <span className="font-bold text-gray-900">-60% reduction</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">Dust & Others (10%)</span>
                    <span className="font-bold text-gray-900">-35% reduction</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full" style={{ width: '35%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall AQI Improvement Projection</h3>
              <div className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-lg border border-green-200">
                <div className="text-center mb-4">
                  <p className="text-gray-600 mb-2">Current Average AQI</p>
                  <p className="text-5xl font-bold text-red-600">281</p>
                </div>
                <div className="text-center mb-4">
                  <svg className="w-12 h-12 mx-auto text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
                <div className="text-center">
                  <p className="text-gray-600 mb-2">Projected AQI (Full Implementation)</p>
                  <p className="text-5xl font-bold text-green-600">168</p>
                  <p className="text-sm text-gray-600 mt-2">~40% overall reduction</p>
                </div>
              </div>
              <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-900">
                  <strong>Note:</strong> These projections are based on CleanSkAI's ML models and assume full compliance with all recommended measures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
