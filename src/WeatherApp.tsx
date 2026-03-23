import { useState, useEffect } from "react";
import "./styles/App.css";
import { WeatherNow } from "./WeatherNow.tsx";
import type { WeatherMode } from "./types/Types.ts";
import { Forecast4Days } from "./Forecast4Days.tsx";
import { Forecast16Days } from "./Forecast16Days.tsx";

function App() {
  const [city, setCity] = useState(() => localStorage.getItem("lastCity") || "");
  const [inputCity, setInputCity] = useState(city || "");
  const [mode, setMode] = useState<WeatherMode>("current");
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    if (!city) {
      setShowPrompt(true);
    } else {
      setShowPrompt(false);
      localStorage.setItem("lastCity", city);
    }
  }, [city]);

  const handleSearch = () => {
    setCity(inputCity);
  };

  return (
    <div className="mainWingow">
      {showPrompt ? (
        <div className="welcomeMessage">
          <h1>What city are you looking for?</h1>
          <input
            className="search"
            type="text"
            placeholder="Enter city"
            value={inputCity}
            onChange={(e) => setInputCity(e.target.value)}
          />
          <button className="buttonSearch" onClick={handleSearch}>Search</button>
        </div>
      ) : (
        <div className="positionNav">
          <div>
            <input
              className="search"
              type="text"
              placeholder="Введите город"
              value={inputCity}
              onChange={(e) => setInputCity(e.target.value)}
            />
            <button className="buttonSearch" onClick={handleSearch}>Search</button>
          </div>

          <div className="buttons">
            <button
              className={`buttonsNav ${mode === "current" ? "active" : ""}`}
              onClick={() => setMode("current")}
            >
              Now
            </button>
            <button
              className={`buttonsNav ${mode === "5days" ? "active" : ""}`}
              onClick={() => setMode("5days")}
            >
              5 days
            </button>
            <button
              className={`buttonsNav ${mode === "14days" ? "active" : ""}`}
              onClick={() => setMode("14days")}
            >
              14 days
            </button>
          </div>

          {mode === "current" && <WeatherNow city={city} />}
          {mode === "5days" && <Forecast4Days city={city} />}
          {mode === "14days" && <Forecast16Days city={city} />}
        </div>
      )}
    </div>
  );
}

export default App;