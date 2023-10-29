const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");
const errorMsg = document.getElementById("errorMsg");

const cityNameEl = document.getElementById("cityName");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

function getConditionText(code) {
  if (code === 0) return "Clear sky";
  if (code === 1 || code === 2 || code === 3) return "Partly cloudy";
  if (code === 45 || code === 48) return "Foggy";
  if (code >= 51 && code <= 67) return "Rain / Drizzle";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 80 && code <= 82) return "Rain showers";
  if (code >= 95) return "Thunderstorm";
  return "Cloudy";
}

async function getWeather(city) {
  errorMsg.classList.add("hidden");
  weatherInfo.classList.add("hidden");
  searchBtn.disabled = true;
  searchBtn.innerText = "Loading...";

  try {
    const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1";
    const geoRes = await fetch(geoUrl);
    if (!geoRes.ok) {
      throw new Error("Could not fetch location");
    }
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      errorMsg.innerText = "City not found. Try another name.";
      errorMsg.classList.remove("hidden");
      return;
    }

    const place = geoData.results[0];
    const lat = place.latitude;
    const lon = place.longitude;

    const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code";
    const weatherRes = await fetch(weatherUrl);
    if (!weatherRes.ok) {
      throw new Error("Could not fetch weather");
    }
    const weatherData = await weatherRes.json();

    const current = weatherData.current;
    cityNameEl.innerText = place.name + (place.country ? ", " + place.country : "");
    tempEl.innerText = Math.round(current.temperature_2m) + " °C";
    conditionEl.innerText = "Condition: " + getConditionText(current.weather_code);
    humidityEl.innerText = "Humidity: " + current.relative_humidity_2m + "%";
    windEl.innerText = "Wind: " + current.wind_speed_10m + " km/h";

    weatherInfo.classList.remove("hidden");
  } catch (err) {
    errorMsg.innerText = "Something went wrong. Please try again.";
    errorMsg.classList.remove("hidden");
  } finally {
    searchBtn.disabled = false;
    searchBtn.innerText = "Search";
  }
}

function handleSearch() {
  const city = cityInput.value.trim();
  if (city === "") {
    errorMsg.innerText = "Please enter a city name.";
    errorMsg.classList.remove("hidden");
    weatherInfo.classList.add("hidden");
    return;
  }
  getWeather(city);
}

searchBtn.addEventListener("click", handleSearch);

cityInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    handleSearch();
  }
});
