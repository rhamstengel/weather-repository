/**
 * Events module: Handles event listeners and app logic.
 */
import { getWeatherData, getForecastData } from './api.js';
import { displayWeather, displayForecast, setBackground, getTempEmoji } from './dom.js';

// ...existing code...

const weatherInfo = document.getElementById('weather-info');
const refreshBtn = document.getElementById('refresh-btn');
const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const forecastSection = document.querySelector('#forecast .forecast-cards');
const recentCitiesContainer = document.getElementById('recent-cities');
const loadingSpinner = document.getElementById('loading-spinner');
const voiceSearchBtn = document.getElementById('voice-search');
const voiceResultSpan = document.getElementById('voice-result');

// Cloud, Lottie, dark mode setup would be imported or defined here as needed

/**
 * Fetches and displays weather and forecast for a city or coordinates.
 * Shows/hides loading spinner.
 * @param {string} [city] - City name.
 * @param {Object} [coords] - Optional coordinates {latitude, longitude}.
 */
async function fetchWeather(city = 'San Francisco', coords = null) {
    if (loadingSpinner) loadingSpinner.style.display = 'flex';
    const weather = await getWeatherData(city, coords);
    displayWeather(weather, weatherInfo, setBackground, getTempEmoji, updateCloudsForWeather, showLottieAnimation);
    const forecast = await getForecastData(city);
    displayForecast(forecast, forecastSection);
    if (loadingSpinner) loadingSpinner.style.display = 'none';
}

/**
 * Sets the season class on the body based on the current month.
 */
function setSeasonClass() {
    const month = new Date().getMonth();
    let season = '';
    if ([2,3,4].includes(month)) season = 'spring'; // Mar-May
    else if ([5,6,7].includes(month)) season = 'summer'; // Jun-Aug
    else if ([8,9,10].includes(month)) season = 'fall'; // Sep-Nov
    else season = 'winter'; // Dec-Feb
    document.body.classList.remove('spring', 'summer', 'fall', 'winter');
    document.body.classList.add(season);
}

window.addEventListener('DOMContentLoaded', setSeasonClass);

/**
 * Plays subtle background sounds based on weather condition.
 * Uses looping audio files at low volume.
 * @param {string} condition - Weather description.
 */
let currentAudio = null;
function playWeatherSound(condition) {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
    let src = '';
    condition = condition.toLowerCase();
    if (/rain/.test(condition)) src = 'sounds/rain.mp3';
    else if (/thunderstorm|storm/.test(condition)) src = 'sounds/storm.mp3';
    else if (/wind/.test(condition)) src = 'sounds/wind.mp3';
    else if (/clear|sunny/.test(condition)) src = 'sounds/birds.mp3';
    else src = '';
    if (src) {
        currentAudio = new Audio(src);
        currentAudio.loop = true;
        currentAudio.volume = 0.15;
        currentAudio.play();
    }
}

/**
 * Handles voice input for city search using Web Speech API.
 */
function startVoiceSearch() {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
        voiceResultSpan.textContent = 'Speech recognition not supported.';
        return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    voiceResultSpan.textContent = 'Listening...';
    recognition.start();
    recognition.onresult = (event) => {
        const city = event.results[0][0].transcript;
        voiceResultSpan.textContent = `You said: ${city}`;
        cityInput.value = city;
        fetchWeather(city);
    };
    recognition.onerror = (event) => {
        voiceResultSpan.textContent = 'Could not recognize speech.';
    };
}
if (voiceSearchBtn) {
    voiceSearchBtn.addEventListener('click', startVoiceSearch);
}

// Export main functions as needed
export { fetchWeather };
