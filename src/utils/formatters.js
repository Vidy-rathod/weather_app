import { format, parseISO } from 'date-fns';

export const formatTemperature = (temp, unit = 'c') => {
  if (temp === null || temp === undefined) return '--';
  const symbol = unit === 'f' ? '°F' : '°C';
  return `${Math.round(temp)}${symbol}`;
};

export const formatWindSpeed = (speed, unit = 'km/h') => {
  if (speed === null || speed === undefined) return '--';
  return `${Math.round(speed)} ${unit}`;
};

export const formatPressure = (pressure) => {
  if (pressure === null || pressure === undefined) return '--';
  return `${pressure} mb`;
};

export const formatHumidity = (humidity) => {
  if (humidity === null || humidity === undefined) return '--';
  return `${humidity}%`;
};

export const formatVisibility = (visibility, unit = 'km') => {
  if (visibility === null || visibility === undefined) return '--';
  return `${visibility} ${unit}`;
};

export const formatTime = (timeString) => {
  if (!timeString) return '--';
  try {
    return format(parseISO(timeString), 'h:mm a');
  } catch {
    return timeString;
  }
};

export const formatDate = (dateString, formatStr = 'MMM dd, yyyy') => {
  if (!dateString) return '--';
  try {
    return format(parseISO(dateString), formatStr);
  } catch {
    return dateString;
  }
};

export const formatDayName = (dateString) => {
  if (!dateString) return '--';
  try {
    return format(parseISO(dateString), 'EEE');
  } catch {
    return dateString;
  }
};

export const formatFullDay = (dateString) => {
  if (!dateString) return '--';
  try {
    return format(parseISO(dateString), 'EEEE');
  } catch {
    return dateString;
  }
};

export const getWeatherIconUrl = (iconCode) => {
  if (!iconCode) return null;
  return iconCode;
};

export const getWeatherDescription = (weatherData) => {
  if (!weatherData || !weatherData.descriptions || weatherData.descriptions.length === 0) {
    return 'Unknown';
  }
  return weatherData.descriptions[0];
};

export const convertTemperature = (temp, fromUnit, toUnit) => {
  if (fromUnit === toUnit) return temp;
  
  if (fromUnit === 'c' && toUnit === 'f') {
    return (temp * 9/5) + 32;
  }
  
  if (fromUnit === 'f' && toUnit === 'c') {
    return (temp - 32) * 5/9;
  }
  
  return temp;
};
