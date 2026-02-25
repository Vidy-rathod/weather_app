import { useState, useEffect, useCallback } from 'react';
import {
  getCurrentWeather,
  getForecast,
  getHistorical,
  getMarine,
} from '../services/weatherApi';

export const useWeather = (location, dataType, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { days = 7, historicalDate = null, units = 'm' } = options;

  const fetchWeather = useCallback(async () => {
    if (!location) return;

    setLoading(true);
    setError(null);

    try {
      let result;

      switch (dataType) {
        case 'current':
          result = await getCurrentWeather(location, units);
          break;
        case 'forecast':
          result = await getForecast(location, days, units);
          break;
        case 'historical':
          if (!historicalDate) {
            // Don't fetch if no date is selected yet, just return null
            setLoading(false);
            setData(null);
            return;
          }
          result = await getHistorical(location, historicalDate, units);
          break;
        case 'marine':
          result = await getMarine(location, units);
          break;
        default:
          result = await getCurrentWeather(location, units);
      }

      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [location, dataType, days, historicalDate, units]);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  const refetch = useCallback(() => {
    fetchWeather();
  }, [fetchWeather]);

  return { data, loading, error, refetch };
};

export default useWeather;
