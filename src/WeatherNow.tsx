import { useState, useEffect } from "react";
import type { WeatherNowType, WeatherCityProps } from "./types/Types.ts";
import { apiKey } from "./services/weatherApi.ts";
import { weatherIconsByCode } from "./types/Types.ts";
import IconLoading from "../public/loading.gif";
export function WeatherNow({ city }: WeatherCityProps) {
  const [temp, setTemp] = useState<WeatherNowType | null>(null);

  useEffect(() => {
    if (!city) return;

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`,
    )
      .then((response) => response.json())
      .then((data) => {
        setTemp({
          date: data.dt,
          icon: data.weather[0].icon,
          tempNow: data.main.temp,
          min: data.main.temp_min,
          max: data.main.temp_max,
          feelsLike: data.main.temp_max,
          sunRise: new Date(data.sys.sunrise).toLocaleTimeString("uk-UA", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          sunSet: new Date(data.sys.sunset).toLocaleTimeString("uk-UA", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          humidity: data.main.humidity,
          pressure: data.main.pressure,
          visibility: data.visibility,
          wind: data.wind.speed,
          clouds: data.clouds.all,
          rain: data.rain?.["1h"] || 0,
          weatherValue: data.weather[0].main,
          weatherDescription: data.weather[0].description,
          weatherIcon: data.weather[0].icon,
        });
        console.log(data);
      });
  }, [city]);

  if (!temp) return <div className="loading">
      <img src={IconLoading} alt="loading"/><span>Loading</span></div>;

  return (
    <div className="mainWeather">
      <div className="mainInform">
        <p>
          {new Date(temp.date * 1000).toLocaleDateString("en-EN", {
            weekday: "long",
          })}
        </p>
        <div className="divMainWeatherNow">
          <div>
        <img
          className="iconDays"
          src={
            weatherIconsByCode[temp.icon] ||
            "https://img.icons8.com/?size=100&id=2854&format=png"
          }
        />
        </div>
        <div>
        <p>
          {Math.round(temp.tempNow)}°
          <span className="secondText">
            / feels {Math.round(temp.feelsLike)}°
          </span>
        </p>
        </div>
        </div>
      </div>
      <div className="displayDiv">
        <p>
          <img
            className="icon"
            src="https://img.icons8.com/?size=100&id=648&format=png"
          />
          Max: {Math.round(temp.max)}°
        </p>
        <hr />
        <p>
          <img
            className="icon"
            src="https://img.icons8.com/?size=100&id=26031&format=png"
          />
          Min: {Math.round(temp.min)}°
        </p>
      </div>
      <div className="displayDiv">
        <p>
          <img
            className="icon"
            src="https://img.icons8.com/?size=100&id=3454&format=png"
          />
          {temp.sunRise}
        </p>
        <hr />
        <p>
          <img
            className="icon"
            src="https://img.icons8.com/?size=100&id=3455&format=png"
          />
          {temp.sunSet}
        </p>
      </div>

      <div className="allBlocks">
        <div className="block">
          <img
            className="icon"
            src="https://img.icons8.com/?size=48&id=86473&format=png"
          />
          <span>humidity</span>
          {temp.humidity} %
        </div>
        <div className="block">
          <img
            className="icon"
            src="https://img.icons8.com/?size=64&id=17443&format=png"
          />
          <span>rain</span>
          {temp.rain} mm
        </div>
        <div className="block">
          <img
            className="icon"
            src={`https://img.icons8.com/?size=100&id=2854&format=png`}
            alt={temp.weatherDescription}
          />{" "}
          {temp.weatherValue}
        </div>
        <div className="block">
          <img
            className="icon"
            src="https://img.icons8.com/?size=100&id=31842&format=png"
          />{" "}
          {temp.wind} m/s
        </div>
      </div>
    </div>
  );
}
