export const WEATHER_TABS = [
  { id: 'current', label: 'Current', icon: 'Cloud' },
  { id: 'forecast', label: 'Forecast', icon: 'CalendarDays' },
  { id: 'historical', label: 'Historical', icon: 'History' },
  { id: 'marine', label: 'Marine', icon: 'Waves' },
];

export const UNITS = {
  METRIC: 'm',
  FAHRENHEIT: 'f',
  SCIENTIFIC: 's',
};

export const UNIT_LABELS = {
  [UNITS.METRIC]: { temp: '°C', speed: 'km/h', distance: 'km' },
  [UNITS.FAHRENHEIT]: { temp: '°F', speed: 'mph', distance: 'miles' },
  [UNITS.SCIENTIFIC]: { temp: 'K', speed: 'km/h', distance: 'km' },
};

export const DEFAULT_LOCATION = 'New York';

export const FORECAST_DAYS_OPTIONS = [3, 7, 14];

export const WEATHER_ICONS = {
  sunny: 'Sun',
  clear: 'Sun',
  'partly cloudy': 'CloudSun',
  cloudy: 'Cloud',
  overcast: 'Cloud',
  rain: 'CloudRain',
  'light rain': 'CloudDrizzle',
  'heavy rain': 'CloudRain',
  snow: 'Snowflake',
  thunderstorm: 'CloudLightning',
  fog: 'CloudFog',
  mist: 'CloudFog',
};
