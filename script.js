/* ==========================================================
   SkyCast – Weather App
   Vanilla JavaScript · OpenWeatherMap API
   Author: Carlton Turusida
   ========================================================== */

// ============================================================
// 1. CONFIGURATION
// ============================================================

// PASTE YOUR OPENWEATHERMAP API KEY HERE 👇
// Get a free key at: https://home.openweathermap.org/api_keys
const API_KEY = "e14fe0e738d379c5d719da12cbb5b260";

const API_BASE = "https://api.openweathermap.org/data/2.5";
const DEFAULT_CITY = "Rustenburg";

// ============================================================
// 2. DOM ELEMENTS
// ============================================================
const searchForm       = document.getElementById("searchForm");
const searchInput      = document.getElementById("searchInput");
const clearBtn         = document.getElementById("clearBtn");
const locationBtn      = document.getElementById("locationBtn");
const unitCelsius      = document.getElementById("unitCelsius");
const unitFahrenheit   = document.getElementById("unitFahrenheit");
const themeToggle      = document.getElementById("themeToggle");
const themeIcon        = document.getElementById("themeIcon");

const loader           = document.getElementById("loader");
const errorState       = document.getElementById("errorState");
const errorTitle       = document.getElementById("errorTitle");
const errorMessage     = document.getElementById("errorMessage");
const dashboard        = document.getElementById("weatherDashboard");

const cityNameEl       = document.getElementById("cityName");
const dateTimeEl       = document.getElementById("dateTime");
const conditionIconEl  = document.getElementById("conditionIcon");
const tempMainEl       = document.getElementById("tempMain");
const conditionTextEl  = document.getElementById("conditionText");
const feelsLikeEl      = document.getElementById("feelsLike");
const tempMinEl        = document.getElementById("tempMin");
const tempMaxEl        = document.getElementById("tempMax");
const humidityEl       = document.getElementById("humidity");
const windEl           = document.getElementById("wind");
const pressureEl       = document.getElementById("pressure");
const visibilityEl     = document.getElementById("visibility");
const cloudsEl         = document.getElementById("clouds");
const precipEl         = document.getElementById("precip");
const forecastContainer = document.getElementById("forecastContainer");

// ============================================================
// 3. APP STATE
// ============================================================
const state = {
  unit: localStorage.getItem("skycast-unit") || "metric", // "metric" = °C, "imperial" = °F
  theme: localStorage.getItem("skycast-theme") || "light",
  lastCity: localStorage.getItem("skycast-last-city") || DEFAULT_CITY,
  current: null,
  forecast: null,
};

// ============================================================
// 4. INITIALISATION
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  applyUnitUI();
  updateLiveClock();
  setInterval(updateLiveClock, 1000);
  // Try geolocation first; fall back to last city on denial/error.
  tryGeolocation();
});

// ============================================================
// 5. EVENT LISTENERS
// ============================================================
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = searchInput.value.trim();
  if (city) fetchWeatherByCity(city);
});

searchInput.addEventListener("input", () => {
  clearBtn.classList.toggle("d-none", searchInput.value.length === 0);
});

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  clearBtn.classList.add("d-none");
  searchInput.focus();
});

locationBtn.addEventListener("click", tryGeolocation);

unitCelsius.addEventListener("click", () => setUnit("metric"));
unitFahrenheit.addEventListener("click", () => setUnit("imperial"));

themeToggle.addEventListener("click", () => {
  const next = document.body.classList.contains("dark-mode") ? "light" : "dark";
  applyTheme(next);
});

// ============================================================
// 6. THEME + UNIT HELPERS
// ============================================================
function applyTheme(theme) {
  state.theme = theme;
  localStorage.setItem("skycast-theme", theme);
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
    themeIcon.className = "bi bi-sun-fill";
  } else {
    document.body.classList.remove("dark-mode");
    themeIcon.className = "bi bi-moon-stars-fill";
  }
}

function setUnit(unit) {
  if (state.unit === unit) return;
  state.unit = unit;
  localStorage.setItem("skycast-unit", unit);
  applyUnitUI();
  if (state.current) renderAll(state.current, state.forecast);
}

function applyUnitUI() {
  const isC = state.unit === "metric";
  unitCelsius.classList.toggle("active", isC);
  unitFahrenheit.classList.toggle("active", !isC);
  unitCelsius.setAttribute("aria-pressed", isC);
  unitFahrenheit.setAttribute("aria-pressed", !isC);
}

// ============================================================
// 7. GEOLOCATION
// ============================================================
function tryGeolocation() {
  if (!navigator.geolocation) {
    fetchWeatherByCity(state.lastCity);
    return;
  }
  showLoader();
  navigator.geolocation.getCurrentPosition(
    (pos) => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
    (err) => {
      console.warn("Geolocation error:", err.message);
      // Fall back silently
      fetchWeatherByCity(state.lastCity);
    },
    { timeout: 8000 }
  );
}

// ============================================================
// 8. API CALLS
// ============================================================
async function fetchWeatherByCity(city) {
  if (!ensureKey()) return;
  showLoader();
  try {
    const current  = await fetchJSON(`${API_BASE}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`);
    const forecast = await fetchJSON(`${API_BASE}/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`);
    state.lastCity = current.name;
    localStorage.setItem("skycast-last-city", current.name);
    renderAll(current, forecast);
  } catch (err) {
    handleError(err);
  }
}

async function fetchWeatherByCoords(lat, lon) {
  if (!ensureKey()) return;
  showLoader();
  try {
    const current  = await fetchJSON(`${API_BASE}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
    const forecast = await fetchJSON(`${API_BASE}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
    renderAll(current, forecast);
  } catch (err) {
    handleError(err);
  }
}

async function fetchJSON(url) {
  let response;
  try {
    response = await fetch(url);
  } catch {
    throw { type: "network" };
  }
  if (!response.ok) {
    if (response.status === 404) throw { type: "notfound" };
    if (response.status === 401) throw { type: "auth" };
    throw { type: "api", status: response.status };
  }
  return response.json();
}

function ensureKey() {
  if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
    showError(
      "API Key Missing",
      "Please add your free OpenWeatherMap API key inside script.js to start using SkyCast."
    );
    return false;
  }
  return true;
}

// ============================================================
// 9. RENDERING
// ============================================================
function renderAll(current, forecast) {
  state.current = current;
  state.forecast = forecast;

  hideError();
  hideLoader();
  dashboard.classList.remove("d-none");

  renderCurrent(current);
  renderForecast(forecast);
  setDynamicBackground(current.weather[0], current.dt, current.sys);
}

function renderCurrent(data) {
  const mainCondition = data.weather[0];
  const isNight = isNightTime(data.dt, data.sys);

  cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
  conditionTextEl.textContent = mainCondition.description;
  tempMainEl.innerHTML  = `${formatTemp(data.main.temp)}<span class="temp-unit">${unitSymbol()}</span>`;
  feelsLikeEl.textContent = `${formatTemp(data.main.feels_like)}${unitSymbol()}`;
  tempMinEl.textContent = `${formatTemp(data.main.temp_min)}${unitSymbol()}`;
  tempMaxEl.textContent = `${formatTemp(data.main.temp_max)}${unitSymbol()}`;

  humidityEl.textContent   = `${data.main.humidity}%`;
  windEl.textContent       = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
  pressureEl.textContent   = `${data.main.pressure} mb`;
  visibilityEl.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
  cloudsEl.textContent     = `${data.clouds.all}%`;

  const precip = (data.rain?.["1h"] ?? 0) + (data.snow?.["1h"] ?? 0);
  precipEl.textContent = `${(precip / 10).toFixed(2)} cm`;

  conditionIconEl.innerHTML = `<i class="bi ${getIcon(mainCondition.main, isNight)} ${getIconColorClass(mainCondition.main, isNight)}"></i>`;
}

function renderForecast(data) {
  // Group 3-hour entries by day, then pick midday entry where possible
  const byDay = {};
  data.list.forEach((entry) => {
    const date = new Date(entry.dt * 1000);
    const key  = date.toISOString().split("T")[0];
    if (!byDay[key]) byDay[key] = [];
    byDay[key].push(entry);
  });

  const todayKey = new Date().toISOString().split("T")[0];
  const days = Object.keys(byDay).filter(k => k !== todayKey).slice(0, 5);

  forecastContainer.innerHTML = days.map((key) => {
    const entries = byDay[key];
    const midday  = entries.find(e => e.dt_txt.includes("12:00:00")) || entries[Math.floor(entries.length / 2)];
    const temps   = entries.map(e => e.main.temp);
    const min     = Math.min(...entries.map(e => e.main.temp_min));
    const max     = Math.max(...entries.map(e => e.main.temp_max));
    const cond    = midday.weather[0];
    const dayName = new Date(key).toLocaleDateString(undefined, { weekday: "short" });

    return `
      <div class="col-6 col-md-4 col-lg">
        <div class="glass-card forecast-card h-100">
          <p class="forecast-day mb-0">${dayName}</p>
          <div class="forecast-icon ${getIconColorClass(cond.main, false)}">
            <i class="bi ${getIcon(cond.main, false)}"></i>
          </div>
          <div class="forecast-temps">
            <span class="max">${formatTemp(max)}°</span>
            <span class="min">${formatTemp(min)}°</span>
          </div>
        </div>
      </div>`;
  }).join("");
}

// ============================================================
// 10. UTILITIES
// ============================================================
function formatTemp(celsius) {
  if (state.unit === "imperial") return Math.round((celsius * 9) / 5 + 32);
  return Math.round(celsius);
}

function unitSymbol() {
  return state.unit === "metric" ? "°C" : "°F";
}

function isNightTime(dt, sys) {
  if (!sys?.sunrise || !sys?.sunset) return false;
  return dt < sys.sunrise || dt > sys.sunset;
}

function getIcon(main, isNight) {
  switch (main) {
    case "Clear":        return isNight ? "bi-moon-stars-fill" : "bi-sun-fill";
    case "Clouds":       return "bi-cloud-fill";
    case "Rain":
    case "Drizzle":      return "bi-cloud-rain-heavy-fill";
    case "Thunderstorm": return "bi-cloud-lightning-rain-fill";
    case "Snow":         return "bi-cloud-snow-fill";
    case "Mist":
    case "Smoke":
    case "Haze":
    case "Fog":          return "bi-cloud-fog2-fill";
    default:             return "bi-cloud-sun-fill";
  }
}

function getIconColorClass(main, isNight) {
  switch (main) {
    case "Clear":        return isNight ? "icon-night" : "icon-sun";
    case "Clouds":       return "icon-cloud";
    case "Rain":
    case "Drizzle":      return "icon-rain";
    case "Thunderstorm": return "icon-storm";
    case "Snow":         return "icon-snow";
    case "Mist":
    case "Smoke":
    case "Haze":
    case "Fog":          return "icon-mist";
    default:             return "icon-cloud";
  }
}

function setDynamicBackground(condition, dt, sys) {
  const night = isNightTime(dt, sys);
  document.body.className = ""; // wipe weather classes
  if (state.theme === "dark") document.body.classList.add("dark-mode");

  if (night) {
    document.body.classList.add("weather-night");
    return;
  }
  switch (condition.main) {
    case "Clear":        document.body.classList.add("weather-sunny"); break;
    case "Clouds":       document.body.classList.add("weather-cloudy"); break;
    case "Rain":
    case "Drizzle":      document.body.classList.add("weather-rain"); break;
    case "Thunderstorm": document.body.classList.add("weather-thunder"); break;
    case "Snow":         document.body.classList.add("weather-snow"); break;
    case "Mist":
    case "Smoke":
    case "Haze":
    case "Fog":          document.body.classList.add("weather-mist"); break;
    default:             document.body.classList.add("weather-default");
  }
}

function updateLiveClock() {
  const now = new Date();
  const date = now.toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long",
  });
  const time = now.toLocaleTimeString(undefined, {
    hour: "2-digit", minute: "2-digit",
  });
  dateTimeEl.textContent = `${date} · ${time}`;
}

// ============================================================
// 11. LOADER + ERROR HANDLING
// ============================================================
function showLoader() {
  loader.classList.remove("d-none");
  errorState.classList.add("d-none");
  dashboard.classList.add("d-none");
}

function hideLoader() {
  loader.classList.add("d-none");
}

function hideError() {
  errorState.classList.add("d-none");
}

function showError(title, message) {
  hideLoader();
  dashboard.classList.add("d-none");
  errorState.classList.remove("d-none");
  errorTitle.textContent = title;
  errorMessage.textContent = message;
}

function handleError(err) {
  console.error("SkyCast error:", err);
  switch (err.type) {
    case "notfound":
      showError("City Not Found", "We couldn't find that city. Please check the spelling and try again.");
      break;
    case "auth":
      showError("Invalid API Key", "Your OpenWeatherMap API key is invalid or not yet active. New keys can take a few minutes to activate.");
      break;
    case "network":
      showError("No Internet Connection", "Please check your network connection and try again.");
      break;
    case "api":
      showError("API Error", `OpenWeatherMap returned an error (status ${err.status}). Please try again later.`);
      break;
    default:
      showError("Something went wrong", "Unexpected error. Please try again.");
  }
}