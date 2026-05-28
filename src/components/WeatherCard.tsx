import { useEffect, useState } from "react";

import locations from "../data/locations.json";

import "./WeatherCard.css";

function WeatherCard() {

  const countries = Object.keys(locations);
  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
  const [country, setCountry] = useState("India");

  const [city, setCity] = useState("Chandigarh");

  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
    )
      .then(res => res.json())
      .then(data => setWeather(data));
  }, [city, API_KEY]);

  const cities =
    locations[country as keyof typeof locations];

  if (!weather || !weather.current) {

    return (
      <div className="weather-card">
        Loading weather...
      </div>
    );
  }

  return (
    <div className="weather-card">

      <h2>Weather</h2>

      {/* DROPDOWNS */}

      <div className="weather-selectors">

        <select
          value={country}
          onChange={(e) => {

            const newCountry = e.target.value;

            setCountry(newCountry);

            setCity(
              locations[
                newCountry as keyof typeof locations
              ][0]
            );
          }}
        >

          {countries.map((c) => (

            <option
              key={c}
              value={c}
            >
              {c}
            </option>

          ))}

        </select>

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >

          {cities.map((c) => (

            <option
              key={c}
              value={c}
            >
              {c}
            </option>

          ))}

        </select>

      </div>

      {/* WEATHER */}

      <div className="weather-main">

        <img
          src={weather.current.condition.icon}
          alt="weather"
        />

        <h1>
          {weather.current.temp_c}°C
        </h1>

        <p>
          {weather.location.name},
          {" "}
          {weather.location.country}
        </p>

      </div>

      <div className="weather-details">

        <div>
          <span>Condition</span>

          <strong>
            {weather.current.condition.text}
          </strong>
        </div>

        <div>
          <span>Humidity</span>

          <strong>
            {weather.current.humidity}%
          </strong>
        </div>

        <div>
          <span>Wind</span>

          <strong>
            {weather.current.wind_kph} km/h
          </strong>
        </div>

        <div>
          <span>Feels Like</span>

          <strong>
            {weather.current.feelslike_c}°C
          </strong>
        </div>

      </div>

    </div>
  );
}

export default WeatherCard;