import { useState } from 'react';
import { fetchWeather } from './features/weather/api';
import { WeatherData } from './features/weather/types';
import SearchBar from './features/weather/SearchBar';
import WeatherCard from './features/weather/WeatherCard';

export default function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (city: string) => {
    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const data = await fetchWeather(city);
      setWeather(data);
    } catch (err: unknown) {
      setError('Pilsēta nav atrasta. Mēģini vēlreiz!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 flex flex-col items-center justify-center p-4 gap-6">
      <h1 className="text-4xl font-extrabold text-white tracking-tight">
        🌤️ Laika prognoze
      </h1>

      <SearchBar onSearch={handleSearch} loading={loading} />

      {loading && (
        <p className="text-white/80 text-lg animate-pulse">Ielādē datus...</p>
      )}

      {error && (
        <div className="bg-red-500/30 border border-red-300 text-white px-6 py-3 rounded-xl">
          ⚠️ {error}
        </div>
      )}

      {weather && <WeatherCard data={weather} />}
    </div>
  );
}