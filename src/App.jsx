import { useState } from 'react';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import CurrentWeather from './components/weather/CurrentWeather';
import ForecastView from './components/weather/ForecastView';
import HistoricalView from './components/weather/HistoricalView';
import MarineView from './components/weather/MarineView';
import LoadingState from './components/common/LoadingState';
import ErrorState from './components/common/ErrorState';
import useWeather from './hooks/useWeather';
import useLocalStorage from './hooks/useLocalStorage';
import { DEFAULT_LOCATION, UNITS } from './utils/constants';

function App() {
  const [location, setLocation] = useLocalStorage('weather_location', DEFAULT_LOCATION);
  const [activeTab, setActiveTab] = useLocalStorage('weather_tab', 'current');
  const [units, setUnits] = useLocalStorage('weather_units', UNITS.METRIC);
  const [historicalDate, setHistoricalDate] = useState(null);
  const [forecastDays, setForecastDays] = useState(7);

  const { data, loading, error, refetch } = useWeather(location, activeTab, {
    days: forecastDays,
    historicalDate,
    units,
  });

  const handleLocationChange = (newLocation) => {
    setLocation(newLocation);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleUnitChange = (newUnits) => {
    setUnits(newUnits);
  };

  const handleHistoricalDateChange = (date) => {
    setHistoricalDate(date);
  };

  const renderContent = () => {
    if (loading) {
      return <LoadingState />;
    }

    if (error) {
      return <ErrorState message={error} onRetry={refetch} />;
    }

    switch (activeTab) {
      case 'current':
        return <CurrentWeather data={data} units={units} />;
      case 'forecast':
        return <ForecastView data={data} units={units} />;
      case 'historical':
        return (
          <HistoricalView 
            data={data} 
            units={units} 
            onDateChange={handleHistoricalDateChange}
            loading={loading}
          />
        );
      case 'marine':
        return <MarineView data={data} units={units} />;
      default:
        return <CurrentWeather data={data} units={units} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onLocationChange={handleLocationChange}
        units={units}
        onUnitChange={handleUnitChange}
      />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
          
          <div className="flex-1 min-w-0">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
            <p>Powered by Weatherstack API</p>
            <p>Professional Weather SaaS Application</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
