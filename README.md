# 🌤️ SkyCast – Weather App

A modern, fully-responsive weather application built with **HTML5**, **CSS3**, **vanilla JavaScript**, **Bootstrap 5**, and the **OpenWeatherMap API**. SkyCast features a beautiful glassmorphism UI, dynamic weather backgrounds, 5-day forecasts, and dark/light themes — built as a portfolio-quality showcase project.

> **Built by Carlton Turusida** · [Portfolio](https://carltonturusida.github.io/my-portfolio-website/)

---

## 📋 Project Overview

SkyCast is a production-ready weather dashboard that demonstrates:

- Clean, modular vanilla JavaScript architecture
- Real-world REST API integration (OpenWeatherMap)
- Responsive, accessible UI/UX design
- Modern glassmorphism aesthetic with dynamic theming
- Robust error handling and loading states

It is designed as a **backend developer portfolio piece** highlighting API handling, async/await, fetch patterns, and clean code.

---

## ✨ Features

- 🔍 **Search any city** worldwide
- 📍 **Auto location detection** via browser geolocation
- 🌡️ **Current weather** — temperature, feels-like, humidity, wind, pressure, visibility, cloud cover, precipitation, min/max
- 📅 **5-day forecast** with day cards
- 🎨 **Dynamic backgrounds** for sunny, cloudy, rain, snow, thunderstorm, mist & night
- 🌗 **Dark / Light mode** with `localStorage` persistence
- 🌡️ **°C / °F temperature toggle** with persistence
- 🕒 **Live date & time**
- ❌ Friendly **404 illustration** and clear error messages
- ♿ **Accessible**: semantic HTML, ARIA labels, keyboard support
- 📱 **Fully responsive**: mobile, tablet, laptop, desktop

---

## 🛠️ Technologies Used

- **HTML5** – Semantic markup
- **CSS3** – Custom properties, glassmorphism, animations, responsive design
- **JavaScript (ES6+)** – Async/await, Fetch API, modular structure
- **Bootstrap 5.3** – Grid system & utilities
- **Bootstrap Icons 1.11** – Weather icons
- **Google Fonts** – Poppins (display) + Inter (body)
- **OpenWeatherMap API** – Weather data

---

## 📁 Folder Structure

```bash
SkyCast-Weather-App/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── icons/
    │   ├── favicon.svg
    │   └── logo.svg
    ├── images/
    │   └── 404-weather.svg
    └── backgrounds/
```

---

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/skycast-weather-app.git
cd skycast-weather-app
```

### 2. Get a free OpenWeatherMap API key

1. Go to [https://openweathermap.org/](https://openweathermap.org/)
2. Create a free account
3. Open [API Keys](https://home.openweathermap.org/api_keys)
4. Copy your key (new keys can take a few minutes to activate)

### 3. Add your API key

Open `script.js` and locate this section near the top:

```js
// PASTE YOUR OPENWEATHERMAP API KEY HERE 👇
const API_KEY = "YOUR_API_KEY_HERE";
```

Replace `"YOUR_API_KEY_HERE"` with your actual key:

```js
const API_KEY = "your_openweathermap_api_key";
```

### 4. Run the app

### Option A — VS Code Live Server (Recommended)

1. Install the **Live Server** extension in VS Code
2. Open the project folder in VS Code
3. Right-click `index.html`
4. Click **"Open with Live Server"**

### Option B — Open directly

Double-click `index.html` to open it in your browser.

> ⚠️ Note: Geolocation features work best using `http://` or `https://`, so Live Server is recommended.

---

## 🌐 Deploying to GitHub Pages

1. Push your project to GitHub:

```bash
git init
git add .
git commit -m "Initial commit – SkyCast Weather App"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/skycast-weather-app.git
git push -u origin main
```

2. Open your GitHub repository
3. Go to **Settings → Pages**
4. Under **Source**, select:
   - **Deploy from a branch**
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **Save**

Your app will be live at:

```bash
https://YOUR_USERNAME.github.io/skycast-weather-app/
```

---

## 🔗 Links

- 🌐 **Live Demo:** https://carltonturusida.github.io/skycast-weather-app/
- 📦 **GitHub Repository:** https://github.com/carltonturusida/skycast-weather-app
- 👤 **Portfolio Website:** https://carltonturusida.github.io/my-portfolio-website/
- 🌤️ **OpenWeatherMap:** https://openweathermap.org/

---

## 👤 Author

### Carlton Turusida
**Backend Developer**

- LinkedIn: https://www.linkedin.com/in/carltonturusida
- GitHub: https://github.com/carltonturusida
- Portfolio: https://carltonturusida.github.io/my-portfolio-website/

---

## 🙏 Credits

- Built with ❤️ by **Carlton Turusida**
- Weather data powered by **OpenWeatherMap**
- UI components from **Bootstrap 5** & **Bootstrap Icons**
- Typography from **Google Fonts**

---

## 📄 License

This project is open-source and available under the **MIT License**. Feel free to use it as inspiration for your own portfolio.

```text
MIT License © 2025 Carlton Turusida
```