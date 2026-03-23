import type { DailyWeather, WeatherCityProps } from "./types/Types.ts";
import { getWeatherIcon } from "./types/Types.ts";
import { useEffect, useState } from "react";
import IconLoading from "../public/loading.gif";

export function Forecast16Days({ city }: WeatherCityProps) {
  const [forecast, setForecast] = useState<DailyWeather | null>(null);

  const getWeather = async (city: string) => {
    const geo = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`,
    ).then((res) => res.json());
    const { latitude, longitude } = geo.results[0];
    const weather = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=14`,
    ).then((res) => res.json());
    console.log("weather16: ", weather);
    setForecast(weather.daily);
  };
  useEffect(() => {
    if (!city) return;
    getWeather(city);
    console.log(city);
  }, [city]);
  if (!forecast)
    return (
      <div className="loading">
        <img src={IconLoading} alt="loading" />
        <span>Loading...</span>
      </div>
    );

  return (
    <>
      <div className="allBlocks14days">
        {forecast.time.map((date, index) => (
          <div key={date} className="forecastCard width16">
            <p>{new Date(date).toLocaleDateString("uk-UA")}</p>
            <img
              src={getWeatherIcon(forecast.weather_code[index])}
              alt="weather"
            />
            <div
              className="displayDiv"
              style={{ backgroundColor: "transparent", margin: "0px 10px" }}
            >
              <p>
                <img
                  className="icon"
                  src="https://img.icons8.com/?size=100&id=648&format=png"
                />{" "}
                Max: {Math.round(forecast.temperature_2m_max[index])}°
              </p>
              <hr />
              <p>
                <img
                  className="icon"
                  src="https://img.icons8.com/?size=100&id=26031&format=png"
                />{" "}
                Min: {Math.round(forecast.temperature_2m_min[index])}°
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
