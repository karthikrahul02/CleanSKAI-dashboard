export const getAQICategory = (aqi: number): string => {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
};

export const getAQIColor = (aqi: number): string => {
  if (aqi <= 50) return '#00E400';
  if (aqi <= 100) return '#FFFF00';
  if (aqi <= 150) return '#FF7E00';
  if (aqi <= 200) return '#FF0000';
  if (aqi <= 300) return '#8F3F97';
  return '#7E0023';
};

export const getHealthAdvice = (aqi: number): string => {
  if (aqi <= 50) return 'Air quality is satisfactory. Enjoy outdoor activities!';
  if (aqi <= 100) return 'Acceptable air quality. Unusually sensitive people should consider limiting prolonged outdoor exertion.';
  if (aqi <= 150) return 'Members of sensitive groups may experience health effects. Limit prolonged outdoor exertion.';
  if (aqi <= 200) return 'Everyone may begin to experience health effects. Avoid prolonged outdoor exertion.';
  if (aqi <= 300) return 'Health alert: everyone may experience serious health effects. Avoid outdoor activities.';
  return 'Health warning: emergency conditions. Everyone should avoid all outdoor exertion.';
};
