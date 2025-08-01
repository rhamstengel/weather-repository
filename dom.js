/**
 * DOM module: Handles UI updates and rendering.
 */

/**
 * Sets the page background based on weather condition.
 * @param {string} condition - Weather description (e.g. 'Sunny', 'Rain').
 */
export function setBackground(condition) {
    const body = document.body;
    let bg = '';
    switch (condition.toLowerCase()) {
        case 'clear':
        case 'sunny':
            bg = 'linear-gradient(135deg, #4fc3f7 0%, #81d4fa 100%)';
            break;
        case 'clouds':
        case 'cloudy':
            bg = 'linear-gradient(135deg, #b0bec5 0%, #78909c 100%)';
            break;
        case 'rain':
        case 'storm':
        case 'thunderstorm':
            bg = 'linear-gradient(135deg, #283e51 0%, #485563 100%)';
            break;
        case 'snow':
            bg = 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)';
            break;
        case 'sunset':
            bg = 'linear-gradient(135deg, #ffb347 0%, #ffcc80 100%)';
            break;
        default:
            bg = 'linear-gradient(135deg, #ece9e6 0%, #ffffff 100%)';
    }
    body.style.background = bg;
}

/**
 * Returns an emoji for a given temperature value.
 * @param {number} temp - Temperature in Celsius.
 * @returns {string} Emoji character.
 */
export function getTempEmoji(temp) {
    if (temp <= 0) return '🧊';
    if (temp <= 10) return '🥶';
    if (temp <= 20) return '😊';
    if (temp <= 28) return '😎';
    if (temp <= 35) return '🥵';
    return '🔥';
}

/**
 * Displays current weather info in the dashboard.
 * @param {Object} weather - Weather data object.
 */
export function displayWeather(weather, weatherInfo, setBackgroundFn, getTempEmojiFn, updateCloudsForWeather, showLottieAnimation) {
    if (weather) {
        const emoji = getTempEmojiFn(weather.feelsLike);
        weatherInfo.innerHTML = `
            <strong>${weather.city}</strong><br>
            Temperature: ${weather.temperature}°C<br>
            Feels like: ${weather.feelsLike}°C ${emoji}<br>
            Humidity: ${weather.humidity}%<br>
            Wind Speed: ${weather.windSpeed} m/s<br>
            Condition: ${weather.description}<br>
            <span class="weather-icon-wrapper">
                <img class="weather-icon" src="https://openweathermap.org/img/wn/${weather.icon}.png" alt="${weather.description}">
            </span>
        `;
        setBackgroundFn(weather.description);
        setTimeout(() => {
            const icon = weatherInfo.querySelector('.weather-icon');
            if (icon) icon.classList.add('visible');
        }, 100);
        updateCloudsForWeather(weather);
        showLottieAnimation(weather.description);
    } else {
        weatherInfo.innerHTML = 'Unable to retrieve weather data.';
    }
}

/**
 * Displays the 5-day forecast in the dashboard.
 * @param {Array} forecast - Array of forecast day objects.
 * @param {HTMLElement} forecastSection - Container for forecast cards.
 */
export function displayForecast(forecast, forecastSection) {
    if (!forecastSection) return;
    forecastSection.innerHTML = '';
    forecast.forEach(day => {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div>${day.date}</div>
            <span class="weather-icon-wrapper">
                <img class="weather-icon" src="https://openweathermap.org/img/wn/${day.icon}.png" alt="${day.description}">
            </span>
            <div>${day.temperature}°C</div>
            <div>${day.description}</div>
        `;
        forecastSection.appendChild(card);
        setTimeout(() => {
            const icon = card.querySelector('.weather-icon');
            if (icon) icon.classList.add('visible');
        }, 100);
    });
}
