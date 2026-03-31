import { WeatherData } from './types';

interface Props {
  data: WeatherData;
}

export default function WeatherCard({ data }: Props) {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  return (
    <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 text-white w-full max-w-md shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">{data.name}, {data.sys.country}</h2>
          <p className="capitalize text-white/80 mt-1">{data.weather[0].description}</p>
        </div>
        <img src={iconUrl} alt="ikona" className="w-20 h-20" />
      </div>

      <div className="mt-6 text-6xl font-extrabold text-center">
        {Math.round(data.main.temp)}°C
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 text-center text-sm">
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-white/60">Sajūta</p>
          <p className="font-semibold text-lg">{Math.round(data.main.feels_like)}°C</p>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-white/60">Mitrums</p>
          <p className="font-semibold text-lg">{data.main.humidity}%</p>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-white/60">Vējš</p>
          <p className="font-semibold text-lg">{data.wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
}