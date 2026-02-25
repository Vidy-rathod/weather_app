import axios from 'axios';

// API Key should be stored in environment variables for production
const API_KEY = import.meta.env.VITE_WEATHERSTACK_API_KEY || 'efe61a97a18ead1ed09af343e1a13d82';
const BASE_URL = 'http://api.weatherstack.com';

// Enable mock data mode when API rate limit is reached
const USE_MOCK_DATA = true;

const weatherApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Generate realistic weather based on location name
const generateWeatherForLocation = (query) => {
  const locationMap = {
    'new york': { temp: 22, country: 'United States', region: 'New York', lat: '40.714', lon: '-74.006', timezone: 'America/New_York' },
    'london': { temp: 15, country: 'United Kingdom', region: 'City of London', lat: '51.507', lon: '-0.128', timezone: 'Europe/London' },
    'tokyo': { temp: 26, country: 'Japan', region: 'Tokyo', lat: '35.689', lon: '139.692', timezone: 'Asia/Tokyo' },
    'paris': { temp: 20, country: 'France', region: 'Île-de-France', lat: '48.856', lon: '2.352', timezone: 'Europe/Paris' },
    'sydney': { temp: 18, country: 'Australia', region: 'New South Wales', lat: '-33.868', lon: '151.209', timezone: 'Australia/Sydney' },
    'dubai': { temp: 38, country: 'United Arab Emirates', region: 'Dubai', lat: '25.204', lon: '55.271', timezone: 'Asia/Dubai' },
    'mumbai': { temp: 32, country: 'India', region: 'Maharashtra', lat: '19.076', lon: '72.878', timezone: 'Asia/Kolkata' },
    'singapore': { temp: 31, country: 'Singapore', region: 'Singapore', lat: '1.352', lon: '103.820', timezone: 'Asia/Singapore' },
  };
  
  const queryLower = query.toLowerCase();
  const locationData = locationMap[queryLower] || { 
    temp: 20 + Math.floor(Math.random() * 15), 
    country: 'Unknown', 
    region: 'Unknown', 
    lat: '0.000', 
    lon: '0.000', 
    timezone: 'UTC' 
  };
  
  // Add some randomness to temperature
  const tempVariation = Math.floor(Math.random() * 5) - 2;
  locationData.temp += tempVariation;
  
  return locationData;
};

// Mock data for development/demo when API is rate limited
const getMockCurrentWeather = (query, units = 'm') => {
  const locationData = generateWeatherForLocation(query);
  const isFahrenheit = units === 'f';
  const temp = isFahrenheit ? Math.round(locationData.temp * 9/5 + 32) : locationData.temp;
  const feelsLike = isFahrenheit ? Math.round((locationData.temp + 2) * 9/5 + 32) : locationData.temp + 2;
  
  // Determine weather condition based on temperature
  let weatherDesc = 'Sunny';
  let weatherIcon = 'https://cdn.weatherstack.com/images/wsymbols01_png_64/wsymbol_0001_sunny.png';
  let weatherCode = 113;
  
  if (locationData.temp < 5) {
    weatherDesc = 'Light Snow';
    weatherIcon = 'https://cdn.weatherstack.com/images/wsymbols01_png_64/wsymbol_0011_light_snow.png';
    weatherCode = 326;
  } else if (locationData.temp < 15) {
    weatherDesc = 'Partly Cloudy';
    weatherIcon = 'https://cdn.weatherstack.com/images/wsymbols01_png_64/wsymbol_0004_cloudy.png';
    weatherCode = 116;
  } else if (locationData.temp > 30) {
    weatherDesc = 'Sunny';
    weatherIcon = 'https://cdn.weatherstack.com/images/wsymbols01_png_64/wsymbol_0001_sunny.png';
    weatherCode = 113;
  } else if (Math.random() > 0.7) {
    weatherDesc = 'Light Rain';
    weatherIcon = 'https://cdn.weatherstack.com/images/wsymbols01_png_64/wsymbol_0017_cloudy_with_light_rain.png';
    weatherCode = 296;
  }
  
  return {
    request: {
      type: 'City',
      query: query,
      language: 'en',
      unit: units,
    },
    location: {
      name: query.split(',')[0].replace(/\b\w/g, l => l.toUpperCase()),
      country: locationData.country,
      region: locationData.region,
      lat: locationData.lat,
      lon: locationData.lon,
      timezone_id: locationData.timezone,
      localtime: new Date().toISOString().replace('T', ' ').slice(0, 16),
      localtime_epoch: Math.floor(Date.now() / 1000),
      utc_offset: '+0.0',
    },
    current: {
      observation_time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      temperature: temp,
      weather_code: weatherCode,
      weather_icons: [weatherIcon],
      weather_descriptions: [weatherDesc],
      wind_speed: 10 + Math.floor(Math.random() * 15),
      wind_degree: Math.floor(Math.random() * 360),
      wind_dir: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.floor(Math.random() * 8)],
      pressure: 1000 + Math.floor(Math.random() * 30),
      precip: weatherDesc.includes('Rain') || weatherDesc.includes('Snow') ? Math.random() * 5 : 0,
      humidity: 40 + Math.floor(Math.random() * 40),
      cloudcover: weatherDesc.includes('Cloudy') ? 50 + Math.floor(Math.random() * 40) : Math.floor(Math.random() * 30),
      feelslike: feelsLike,
      uv_index: weatherDesc === 'Sunny' ? 7 + Math.floor(Math.random() * 4) : 2 + Math.floor(Math.random() * 4),
      visibility: 10 + Math.floor(Math.random() * 6),
      is_day: 'yes',
    },
  };
};

const getMockForecast = (query, days = 7, units = 'm') => {
  const baseData = getMockCurrentWeather(query, units);
  const forecast = {};
  
  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    
    forecast[dateStr] = {
      date: dateStr,
      date_epoch: Math.floor(date.getTime() / 1000),
      maxtemp: units === 'f' ? 72 + Math.random() * 10 : 22 + Math.random() * 5,
      mintemp: units === 'f' ? 58 + Math.random() * 5 : 14 + Math.random() * 3,
      avgtemp: units === 'f' ? 65 : 18,
      totalsnow: 0,
      sunhour: 8.5,
      uv_index: 5,
      avghumidity: 65,
      precip: Math.random() * 2,
      wind_speed: 10 + Math.random() * 10,
      visibility: 15,
      weather_icons: ['https://cdn.weatherstack.com/images/wsymbols01_png_64/wsymbol_0001_sunny.png'],
      weather_descriptions: i % 3 === 0 ? ['Partly cloudy'] : ['Sunny'],
    };
  }
  
  return {
    ...baseData,
    forecast,
  };
};

const getMockHistorical = (query, historicalDate, units = 'm') => {
  const baseData = getMockCurrentWeather(query, units);
  
  return {
    ...baseData,
    historical: {
      [historicalDate]: {
        date: historicalDate,
        date_epoch: Math.floor(new Date(historicalDate).getTime() / 1000),
        maxtemp: units === 'f' ? 70 : 21,
        mintemp: units === 'f' ? 55 : 13,
        avgtemp: units === 'f' ? 62 : 17,
        avghumidity: 68,
        totalprecip: 1.2,
        totalsnow: 0,
        sunhour: 9,
        uv_index: 5,
        hourly: Array.from({ length: 8 }, (_, i) => ({
          time: `${i * 3}:00`,
          temperature: units === 'f' ? 65 + Math.random() * 5 : 18 + Math.random() * 3,
          weather_code: 113,
          weather_icons: ['https://cdn.weatherstack.com/images/wsymbols01_png_64/wsymbol_0001_sunny.png'],
          weather_descriptions: ['Sunny'],
          wind_speed: 12,
          wind_degree: 200,
          wind_dir: 'SSW',
          pressure: 1015,
          precip: 0,
          humidity: 65,
          cloudcover: 15,
          feelslike: units === 'f' ? 67 : 19,
          uv_index: 5,
          visibility: 16,
        })),
        astro: {
          sunrise: '06:15 AM',
          sunset: '07:45 PM',
          moonrise: '08:30 PM',
          moonset: '06:00 AM',
          moon_phase: 'Waxing Gibbous',
          moon_illumination: 75,
        },
      },
    },
  };
};

const getMockMarine = (query, units = 'm') => {
  const baseData = getMockCurrentWeather(query, units);
  
  return {
    ...baseData,
    current: {
      ...baseData.current,
      wave_height: 1.2,
      wave_direction: 'SE',
      wave_period: 8,
      water_temperature: units === 'f' ? 68 : 20,
      swell_height: 0.8,
      swell_direction: 'E',
      swell_period: 10,
    },
  };
};

const getMockLocations = (query) => {
  const cities = [
    { name: 'New York', country: 'United States', region: 'New York', lat: '40.714', lon: '-74.006' },
    { name: 'London', country: 'United Kingdom', region: 'City of London', lat: '51.507', lon: '-0.128' },
    { name: 'Tokyo', country: 'Japan', region: 'Tokyo', lat: '35.689', lon: '139.692' },
    { name: 'Paris', country: 'France', region: 'Île-de-France', lat: '48.856', lon: '2.352' },
    { name: 'Sydney', country: 'Australia', region: 'New South Wales', lat: '-33.868', lon: '151.209' },
    { name: 'Dubai', country: 'United Arab Emirates', region: 'Dubai', lat: '25.204', lon: '55.271' },
    { name: 'Mumbai', country: 'India', region: 'Maharashtra', lat: '19.076', lon: '72.878' },
    { name: 'Singapore', country: 'Singapore', region: 'Singapore', lat: '1.352', lon: '103.820' },
    { name: 'Los Angeles', country: 'United States', region: 'California', lat: '34.052', lon: '-118.244' },
    { name: 'Berlin', country: 'Germany', region: 'Berlin', lat: '52.520', lon: '13.405' },
  ];
  
  const queryLower = query.toLowerCase();
  const filtered = cities.filter(city => 
    city.name.toLowerCase().includes(queryLower) || 
    city.country.toLowerCase().includes(queryLower)
  );
  
  if (filtered.length > 0) {
    return filtered.slice(0, 5);
  }
  
  // Return the query as a custom location if no matches
  return [
    { name: query.replace(/\b\w/g, l => l.toUpperCase()), country: 'Unknown', region: 'Unknown', lat: '0.000', lon: '0.000' },
  ];
};

const makeRequest = async (endpoint, params = {}) => {
  // If mock data is enabled, return mock data instead of making API calls
  if (USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
    
    if (endpoint === '/current') {
      return getMockCurrentWeather(params.query, params.units);
    }
    if (endpoint === '/forecast') {
      return getMockForecast(params.query, params.forecast_days, params.units);
    }
    if (endpoint === '/historical') {
      return getMockHistorical(params.query, params.historical_date, params.units);
    }
    if (endpoint === '/marine') {
      return getMockMarine(params.query, params.units);
    }
    if (endpoint === '/autocomplete') {
      return getMockLocations(params.query);
    }
  }

  try {
    const response = await weatherApi.get(endpoint, {
      params: {
        access_key: API_KEY,
        ...params,
      },
    });

    if (response.data.error) {
      throw new Error(response.data.error.info || 'API Error');
    }

    return response.data;
  } catch (error) {
    if (error.response) {
      if (error.response.status === 429) {
        throw new Error('API rate limit exceeded. Please try again later or upgrade your plan.');
      }
      throw new Error(`API Error: ${error.response.status} - ${error.response.data?.error?.info || error.message}`);
    } else if (error.request) {
      throw new Error('Network error. Please check your connection.');
    } else {
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
};

export const getCurrentWeather = async (query, units = 'm') => {
  return makeRequest('/current', {
    query,
    units,
  });
};

export const getForecast = async (query, days = 7, units = 'm') => {
  return makeRequest('/forecast', {
    query,
    forecast_days: days,
    units,
  });
};

export const getHistorical = async (query, historicalDate, units = 'm') => {
  return makeRequest('/historical', {
    query,
    historical_date: historicalDate,
    units,
  });
};

export const getMarine = async (query, units = 'm') => {
  return makeRequest('/marine', {
    query,
    units,
  });
};

export const searchLocations = async (query) => {
  return makeRequest('/autocomplete', {
    query,
  });
};

export const getBulkCurrent = async (queries, units = 'm') => {
  const queryString = Array.isArray(queries) ? queries.join(';') : queries;
  return makeRequest('/current', {
    query: queryString,
    units,
  });
};

export default {
  getCurrentWeather,
  getForecast,
  getHistorical,
  getMarine,
  searchLocations,
  getBulkCurrent,
};
