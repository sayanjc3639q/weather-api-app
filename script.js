const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");
const errorMsg = document.getElementById("errorMsg");

async function getWeather(city) {
  const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1";
  const geoRes = await fetch(geoUrl);
  const geoData = await geoRes.json();
  console.log(geoData);

  const lat = geoData.results[0].latitude;
  const lon = geoData.results[0].longitude;

  const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code";
  const weatherRes = await fetch(weatherUrl);
  const weatherData = await weatherRes.json();
  console.log(weatherData);
}

searchBtn.addEventListener("click", function () {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});
