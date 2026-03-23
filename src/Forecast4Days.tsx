import { useState, useEffect } from "react";
import type { WeatherTemp5days, WeatherCityProps } from "./types/Types.ts";
import { weatherIconsByCode } from "./types/Types.ts";
import { apiKey } from "./services/weatherApi.ts";
import IconLoading from "../public/loading.gif";

export function Forecast4Days({ city }: WeatherCityProps) {
  const [forecast, setForecast] = useState<WeatherTemp5days[]>([]);

  useEffect(() => {
    if (!city) return;

    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`,
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("Forecast:", data);

        setForecast(data.list);
      });
  }, [city]);
  const groupedForecast = forecast.reduce(
    (acc, item) => {
      const date = new Date(item.dt_txt);
      const dateFormat = date.toLocaleDateString("uk-UA");

      if (!acc[dateFormat]) {
        acc[dateFormat] = [];
      }

      acc[dateFormat].push(item);

      return acc;
    },
    {} as Record<string, WeatherTemp5days[]>,
  );
   if (!forecast)
    return (
      <div className="loading">
        <img src={IconLoading} alt="loading" />
        <span>Loading...</span>
      </div>
    );

  return (
    <div className="forecastContainer">
      {Object.entries(groupedForecast).map(([date, items]) => (
        <div key={date} className="forecastDay">
          <h3>{date}</h3>
          <div className="allBlocks4days">
            {items.map((item, index) => (
              <div
                key={index}
                className="forecastCard"
                style={{ width: "100px" }}
              >
                <p className="forecastTime">
                  {new Date(item.dt_txt).toLocaleTimeString("uk-UA", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>

                <img
                  className="iconDays"
                  src={
                    weatherIconsByCode[item.weather[0].icon] ||
                    "https://img.icons8.com/?size=100&id=2854&format=png"
                  }
                  alt={item.weather[0].description}
                />
                <p>{Math.round(item.main.temp)}°C</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
