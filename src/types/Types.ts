export interface WeatherNowType {
  date:number;
  icon:string;
  tempNow: number;
  min: number;
  max: number;
  feelsLike: number;
  sunRise: string;
  sunSet: string;
  humidity: number;
  pressure: number;
  wind: number;
  clouds: number;
  visibility: number;
  rain: number;
  weatherValue: string;
  weatherDescription:string;
  weatherIcon:string;
}
export interface WeatherTemp5days {
  dt_txt: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
}
export type DailyWeather = {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weather_code:number[];
};
export type Props = {
  forecast: WeatherTemp5days[];
};
export type WeatherMode = "current" | "5days" | "14days";
export type WeatherCityProps = {
  city: string;
};
export const weatherIconsByCode: Record<string, string> = {
  '01d': 'https://img.icons8.com/?size=100&id=648&format=png',
  '01n': 'https://img.icons8.com/?size=100&id=25031&format=png',
  '02d': 'https://img.icons8.com/?size=100&id=658&format=png',
  '02n': 'https://img.icons8.com/?size=100&id=660&format=png',
  '03d': 'https://img.icons8.com/?size=100&id=2854&format=png',
  '03n': 'https://img.icons8.com/?size=100&id=2854&format=png',
  '04d': 'https://img.icons8.com/?size=100&id=2854&format=png',
  '04n': 'https://img.icons8.com/?size=100&id=2854&format=png',
  '09d': 'https://img.icons8.com/?size=100&id=18564&format=png',
  '09n': 'https://img.icons8.com/?size=100&id=18564&format=png',
  '10d': 'https://img.icons8.com/?size=100&id=656&format=png',
  '10n': 'https://img.icons8.com/?size=100&id=656&format=png',
  '11d': 'https://img.icons8.com/?size=100&id=41144&format=png',
  '11n': 'https://img.icons8.com/?size=100&id=41144&format=png',
  '13d': 'https://img.icons8.com/?size=100&id=664&format=png',
  '13n': 'https://img.icons8.com/?size=100&id=664&format=png',
  '50d': 'https://img.icons8.com/?size=160&id=HMyR9EOwCWVD&format=png',
  '50n': 'https://img.icons8.com/?size=160&id=HMyR9EOwCWVD&format=png',
};
export const getWeatherIcon = (code: number) => {
  if (code === 0) return "https://img.icons8.com/?size=100&id=648&format=png";
  if (code <= 2) return "https://img.icons8.com/?size=100&id=658&format=png";
  if (code === 3) return "https://img.icons8.com/?size=100&id=2854&format=png";
  if (code <= 57) return "https://img.icons8.com/?size=100&id=656&format=png";
  if (code <= 67) return "https://img.icons8.com/?size=100&id=656&format=png";
  if (code <= 77) return "https://img.icons8.com/?size=100&id=664&format=png";
  if (code <= 82) return "https://img.icons8.com/?size=100&id=18564&format=png";
  if (code >= 95) return "https://img.icons8.com/?size=100&id=41144&format=png";

  return "https://img.icons8.com/?size=100&id=2854&format=png";
};