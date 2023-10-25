const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");
const errorMsg = document.getElementById("errorMsg");

const cityNameEl = document.getElementById("cityName");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

async function getWeather(city) {
  const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1";
  const geoRes = await fetch(geoUrl);
  const geoData = await geoRes.json();

  const place = geoData.results[0];
  const lat = place.latitude;
  const lon = place.longitude;

  const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code";
  const weatherRes = await fetch(weatherUrl);
  const weatherData = await weatherRes.json();

  const current = weatherData.current;
  cityNameEl.innerText = place.name + ", " + (place.country || "");
  tempEl.innerText = Math.round(current.temperature_2m) + " °C";
  humidityEl.innerText = "Humidity: " + current.relative_humidity_2m + "%";
  windEl.innerText = "Wind: " + current.wind_speed_10m + " km/h";

  weatherInfo.classList.remove("hidden");
}

searchBtn.addEventListener("click", function () {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});
