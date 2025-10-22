export interface AQIZone {
  id: string;
  name: string;
  aqi: number;
  category: string;
  color: string;
  lat: number;
  lng: number;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  visibility: number;
}

export interface PollutionSource {
  name: string;
  percentage: number;
  color: string;
  description: string;
  detectionMethod: string;
}

export interface ForecastData {
  date: string;
  aqi: number;
  category: string;
}

export interface ImprovementMethod {
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  timeline: string;
  icon: string;
}
