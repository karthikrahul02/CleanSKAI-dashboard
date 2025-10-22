import { AQIZone, WeatherData, PollutionSource, ForecastData, ImprovementMethod } from '../types';

export const delhiZones: AQIZone[] = [
  { id: 'connaught', name: 'Connaught Place', aqi: 295, category: 'Very Unhealthy', color: '#8F3F97', lat: 28.6315, lng: 77.2167 },
  { id: 'rohini', name: 'Rohini', aqi: 310, category: 'Hazardous', color: '#7E0023', lat: 28.7215, lng: 77.1177 },
  { id: 'dwarka', name: 'Dwarka', aqi: 280, category: 'Very Unhealthy', color: '#8F3F97', lat: 28.5921, lng: 77.0460 },
  { id: 'noida', name: 'Noida', aqi: 270, category: 'Very Unhealthy', color: '#8F3F97', lat: 28.5355, lng: 77.3910 },
  { id: 'lajpat', name: 'Lajpat Nagar', aqi: 260, category: 'Very Unhealthy', color: '#8F3F97', lat: 28.5672, lng: 77.2433 },
  { id: 'janakpuri', name: 'Janakpuri', aqi: 250, category: 'Very Unhealthy', color: '#8F3F97', lat: 28.6218, lng: 77.0923 },
  { id: 'karol', name: 'Karol Bagh', aqi: 305, category: 'Hazardous', color: '#7E0023', lat: 28.6519, lng: 77.1900 },
];


export const currentWeather: WeatherData = {
  temperature: 18,
  humidity: 65,
  windSpeed: 8,
  visibility: 2.5,
};

export const pollutionSources: PollutionSource[] = [
  {
    name: 'Vehicular Traffic',
    percentage: 35,
    color: '#FF6B6B',
    description: 'Vehicle emissions from 12M+ registered vehicles in NCR',
    detectionMethod: 'Traffic density analysis + NOx sensor data',
  },
  {
    name: 'Construction Dust',
    percentage: 22,
    color: '#4ECDC4',
    description: '850+ active construction sites detected',
    detectionMethod: 'Sentinel-2 satellite imagery + PM10 correlation',
  },
  {
    name: 'Industrial Emissions',
    percentage: 18,
    color: '#95E1D3',
    description: '340+ industrial units with high emissions',
    detectionMethod: 'SO2/NOx monitoring + factory location mapping',
  },
  {
    name: 'Crop/Stubble Burning',
    percentage: 15,
    color: '#F38181',
    description: '1,240 fire incidents detected in surrounding states',
    detectionMethod: 'MODIS fire detection + wind pattern analysis',
  },
  {
    name: 'Dust & Others',
    percentage: 10,
    color: '#AA96DA',
    description: 'Natural dust, pollen, and miscellaneous sources',
    detectionMethod: 'Residual PM2.5/PM10 after source attribution',
  },
];

export const forecastData: ForecastData[] = [
  { date: '2025-10-14', aqi: 287, category: 'Very Unhealthy' },
  { date: '2025-10-15', aqi: 295, category: 'Very Unhealthy' },
  { date: '2025-10-16', aqi: 310, category: 'Hazardous' },
  { date: '2025-10-17', aqi: 298, category: 'Very Unhealthy' },
  { date: '2025-10-18', aqi: 275, category: 'Very Unhealthy' },
  { date: '2025-10-19', aqi: 245, category: 'Very Unhealthy' },
  { date: '2025-10-20', aqi: 220, category: 'Very Unhealthy' },
];

export const improvementMethods: ImprovementMethod[] = [
  {
    title: 'Odd-Even Vehicle Rationing',
    description: 'Implement alternate-day vehicle restrictions based on license plate numbers to reduce vehicular emissions by 30-40%',
    impact: 'High',
    timeline: 'Immediate (1-2 days)',
    icon: 'Car',
  },
  {
    title: 'Construction Activity Suspension',
    description: 'Temporarily halt non-essential construction during peak pollution periods and enforce dust control measures',
    impact: 'High',
    timeline: 'Immediate (24 hours)',
    icon: 'HardHat',
  },
  {
    title: 'Industrial Emission Controls',
    description: 'Mandate emissions reduction at high-polluting industries and switch to cleaner fuels (PNG over coal)',
    impact: 'Medium',
    timeline: 'Short-term (1 week)',
    icon: 'Factory',
  },
  {
    title: 'Public Transport Enhancement',
    description: 'Increase metro frequency, add 500+ electric buses, and subsidize public transport to reduce private vehicle use',
    impact: 'High',
    timeline: 'Medium-term (1-3 months)',
    icon: 'Bus',
  },
  {
    title: 'Water Sprinkling & Mechanical Sweeping',
    description: 'Deploy water tankers for road sprinkling and mechanical sweepers to control dust pollution',
    impact: 'Medium',
    timeline: 'Immediate (6-12 hours)',
    icon: 'Droplets',
  },
  {
    title: 'Green Cover Enhancement',
    description: 'Plant 1M+ trees, create vertical gardens, and develop urban forests to improve air filtration naturally',
    impact: 'High',
    timeline: 'Long-term (6-12 months)',
    icon: 'Trees',
  },
  {
    title: 'Crop Residue Management',
    description: 'Provide subsidized bio-decomposers and farm equipment to prevent stubble burning in neighboring states',
    impact: 'High',
    timeline: 'Seasonal (pre-harvest)',
    icon: 'Wheat',
  },
  {
    title: 'Air Purification Towers',
    description: 'Deploy AI-powered air purification towers in high-pollution zones using HEPA and ionization technology',
    impact: 'Medium',
    timeline: 'Medium-term (2-4 months)',
    icon: 'Wind',
  },
  {
    title: 'Work-From-Home Mandate',
    description: 'Implement mandatory remote work for 50% workforce in corporate sectors during severe pollution episodes',
    impact: 'Medium',
    timeline: 'Immediate (24 hours)',
    icon: 'Home',
  },
  {
    title: 'Real-Time Pollution Tax',
    description: 'Introduce dynamic congestion pricing in pollution hotspots using AI-powered monitoring systems',
    impact: 'Medium',
    timeline: 'Medium-term (3-6 months)',
    icon: 'IndianRupee',
  },
];
