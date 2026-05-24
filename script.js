const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const message = document.getElementById('message');
const result = document.getElementById('result');
const locationEl = document.getElementById('location');
const tempEl = document.getElementById('temp');
const windEl = document.getElementById('wind');
const condEl = document.getElementById('cond');
const timeEl = document.getElementById('time');
const extraEl = document.getElementById('extra');
const iconEl = document.getElementById('icon');

function showMessage(text) {
	message.textContent = text || '';
}

function showResult() {
	result.classList.remove('hidden');
}

function hideResult() {
	result.classList.add('hidden');
}

async function geocode(city) {
	const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5`;
	const res = await fetch(url);
	if (!res.ok) throw new Error('Geocoding request failed');
	const data = await res.json();
	return data;
}

async function fetchWeather(lat, lon) {
	const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;
	const res = await fetch(url);
	if (!res.ok) throw new Error('Weather request failed');
	return res.json();
}

function mapWeatherCode(code) {
	const map = {
		0: 'Clear sky',
		1: 'Mainly clear',
		2: 'Partly cloudy',
		3: 'Overcast',
		45: 'Fog',
		48: 'Depositing rime fog',
		51: 'Light drizzle',
		53: 'Moderate drizzle',
		55: 'Dense drizzle',
		56: 'Light freezing drizzle',
		57: 'Dense freezing drizzle',
		61: 'Slight rain',
		63: 'Moderate rain',
		65: 'Heavy rain',
		66: 'Light freezing rain',
		67: 'Heavy freezing rain',
		71: 'Slight snow fall',
		73: 'Moderate snow fall',
		75: 'Heavy snow fall',
		77: 'Snow grains',
		80: 'Slight rain showers',
		81: 'Moderate rain showers',
		82: 'Violent rain showers',
		85: 'Slight snow showers',
		86: 'Heavy snow showers',
		95: 'Thunderstorm',
		96: 'Thunderstorm with slight hail',
		99: 'Thunderstorm with heavy hail'
	};
	return map[code] || `Unknown (${code})`;
}

async function getWeatherForCity(city) {
	try {
		hideResult();
		showMessage('Searching...');

		const geo = await geocode(city);
		if (!geo || !geo.results || geo.results.length === 0) {
			showMessage('No location found. Try a different city.');
			return;
		}

		const place = geo.results[0];
		const lat = place.latitude;
		const lon = place.longitude;

		const weatherData = await fetchWeather(lat, lon);
		if (!weatherData || !weatherData.current_weather) {
			showMessage('Weather data not available for this location.');
			return;
		}

		const cw = weatherData.current_weather;
		locationEl.textContent = `${place.name}${place.admin1 ? ', ' + place.admin1 : ''}${place.country ? ', ' + place.country : ''}`;
		tempEl.textContent = `${cw.temperature} °C`;
		windEl.textContent = `${cw.windspeed} m/s (${cw.winddirection}°)`;
		condEl.textContent = mapWeatherCode(cw.weathercode);
		timeEl.textContent = cw.time;
		extraEl.textContent = `Coordinates: ${lat.toFixed(4)}, ${lon.toFixed(4)} | Data source: Open-Meteo`;

		// Pick a simple icon based on weather code
		let icon = 'cloud';
		if ([0,1].includes(cw.weathercode)) icon = 'sun';
		else if ([2,3,45,48,51,53,55].includes(cw.weathercode)) icon = 'cloud';
		else if ([61,63,65,80,81,82].includes(cw.weathercode)) icon = 'rain';
		iconEl.src = `images/${icon}.svg`;
		iconEl.alt = mapWeatherCode(cw.weathercode);

		showMessage('');
		showResult();
	} catch (err) {
		console.error(err);
		showMessage('Error: ' + (err.message || err));
	}
}

searchBtn.addEventListener('click', () => {
	const city = cityInput.value.trim();
	if (!city) return showMessage('Please enter a city name.');
	getWeatherForCity(city);
});

document.querySelectorAll('.sample').forEach(btn => {
	btn.addEventListener('click', () => {
		cityInput.value = btn.textContent;
		getWeatherForCity(btn.textContent);
	});
});

// Allow Enter key
cityInput.addEventListener('keydown', (e) => {
	if (e.key === 'Enter') searchBtn.click();
});

