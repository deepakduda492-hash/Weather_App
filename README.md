# 🌤️ Weather App

A clean and responsive **Weather Lookup App** built with HTML, CSS, and JavaScript using the free **Open-Meteo API** — no API key required!

---

## 🌐 Live Demo

👉 [View Live](https://deepakduda492-hash.github.io/Weather_app/index.html)

---

## 🔍 Features

- 🏙️ Search weather by any city name worldwide
- 🌡️ Displays Temperature, Wind Speed, Weather Condition & Time
- ⚡ Quick search buttons — London, New York, Tokyo, Sydney
- ⌨️ Press **Enter** key to search
- 🗺️ Shows coordinates and data source
- 📱 Fully responsive on mobile and desktop
- 🆓 Uses **Open-Meteo** — completely free, no API key needed

---

## 🛠️ How It Works

```
User types city → Geocoding API finds coordinates → Weather API returns current data → Displayed on screen
```

1. City name is sent to **Open-Meteo Geocoding API** to get latitude & longitude
2. Coordinates are sent to **Open-Meteo Weather API** to fetch current weather
3. Weather code is mapped to a human-readable condition (e.g. code `61` → "Slight rain")

---

## 🧠 JavaScript Concepts Used

| Concept | Where Used |
|---------|-----------|
| `async / await` | Fetching data from APIs |
| `fetch()` | Making HTTP requests |
| `try / catch` | Handling API errors gracefully |
| DOM Manipulation | Displaying weather data on screen |
| `encodeURIComponent()` | Safely encoding city names in URL |
| `addEventListener` | Button click and Enter key events |
| Object mapping | Weather code → condition text |

---

## 📁 Project Structure

```
Weather_app/
│
├── index.html        # App structure and layout
├── style.css         # Styling and responsive design
├── script.js         # API calls and weather logic
├── images/
│   ├── hero.svg      # Hero illustration
│   ├── sun.svg       # Clear weather icon
│   ├── cloud.svg     # Cloudy weather icon
│   └── rain.svg      # Rainy weather icon
└── README.md         # Project documentation
```

---

## 🌐 APIs Used

| API | Purpose | Cost |
|-----|---------|------|
| [Open-Meteo Geocoding](https://geocoding-api.open-meteo.com) | City name → Coordinates | Free |
| [Open-Meteo Weather](https://api.open-meteo.com) | Coordinates → Weather data | Free |

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure |
| CSS3 | Styling and responsive layout |
| JavaScript (ES6+) | API calls, async/await, DOM updates |

---

## 🚀 Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/deepakduda492-hash/Weather_app.git
   ```
2. Navigate to the folder:
   ```bash
   cd Weather_app
   ```
3. Open `index.html` in your browser — works instantly, no setup needed!

---

## 📸 Screenshot

> _Add a screenshot after uploading_

---

## 👨‍💻 Author

**Deepak**
- GitHub: [@deepakduda492-hash](https://github.com/deepakduda492-hash)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
