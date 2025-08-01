document.addEventListener('DOMContentLoaded', () => {
    const weatherInfo = document.getElementById('weather-info');
    const refreshBtn = document.getElementById('refresh-btn');
    const searchForm = document.getElementById('search-form');
    const cityInput = document.getElementById('city-input');
    const forecastSection = document.querySelector('#forecast .forecast-cards');
    const recentCitiesContainer = document.getElementById('recent-cities');
    const loadingSpinner = document.getElementById('loading-spinner');

    /**
     * Fetches weather data for a city or coordinates (mock for demo).
     * @param {string} city - City name.
     * @param {Object} [coords] - Optional coordinates {latitude, longitude}.
     * @returns {Promise<Object>} Weather data object.
     */
    function getWeatherData(city, coords) {
        // Mock weather data for demo purposes
        if (coords) {
            return Promise.resolve({
                temperature: 25,
                feelsLike: 26,
                humidity: 55,
                windSpeed: 3.2,
                icon: '01d',
                description: 'Clear',
                city: `Your Location (${coords.latitude.toFixed(2)}, ${coords.longitude.toFixed(2)})`,
            });
        }
        return Promise.resolve({
            temperature: 22,
            feelsLike: 22,
            humidity: 60,
            windSpeed: 4.5,
            icon: '01d',
            description: 'Sunny',
            city: city,
        });
    }

    /**
     * Sets the page background based on weather condition.
     * @param {string} condition - Weather description (e.g. 'Sunny', 'Rain').
     */
    function setBackground(condition) {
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

    // Cloud animation setup
    const cloudCanvas = document.getElementById('cloud-canvas');
    const ctx = cloudCanvas.getContext('2d');
    let clouds = [];
    let cloudSpeed = 0.2;
    let cloudDensity = 5;

    function resizeCloudCanvas() {
        cloudCanvas.width = window.innerWidth;
        cloudCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCloudCanvas);
    resizeCloudCanvas();

    /**
     * Creates cloud objects for animation based on density.
     * @param {number} density - Number of clouds to create.
     */
    function createClouds(density) {
        clouds = [];
        for (let i = 0; i < density; i++) {
            clouds.push({
                x: Math.random() * cloudCanvas.width,
                y: Math.random() * cloudCanvas.height * 0.5,
                size: 60 + Math.random() * 40,
                speed: cloudSpeed + Math.random() * 0.1,
                opacity: 0.5 + Math.random() * 0.3,
            });
        }
    }

    /**
     * Draws a single cloud on the canvas.
     * @param {Object} cloud - Cloud object with x, y, size, speed, opacity.
     */
    function drawCloud(cloud) {
        ctx.save();
        ctx.globalAlpha = cloud.opacity;
        ctx.beginPath();
        ctx.arc(cloud.x, cloud.y, cloud.size, Math.PI * 0.8, Math.PI * 2.2);
        ctx.arc(cloud.x + cloud.size * 0.6, cloud.y, cloud.size * 0.7, Math.PI * 0.8, Math.PI * 2.2);
        ctx.arc(cloud.x - cloud.size * 0.6, cloud.y, cloud.size * 0.7, Math.PI * 0.8, Math.PI * 2.2);
        ctx.closePath();
        ctx.fillStyle = '#fff';
        ctx.shadowColor = '#bbb';
        ctx.shadowBlur = 20;
        ctx.fill();
        ctx.restore();
    }

    /**
     * Animates clouds across the canvas.
     */
    function animateClouds() {
        ctx.clearRect(0, 0, cloudCanvas.width, cloudCanvas.height);
        clouds.forEach(cloud => {
            cloud.x += cloud.speed;
            if (cloud.x - cloud.size > cloudCanvas.width) {
                cloud.x = -cloud.size;
                cloud.y = Math.random() * cloudCanvas.height * 0.5;
            }
            drawCloud(cloud);
        });
        requestAnimationFrame(animateClouds);
    }

    /**
     * Updates cloud speed and density based on weather.
     * @param {Object} weather - Weather data object.
     */
    function updateCloudsForWeather(weather) {
        // Faster on windy, denser on rainy
        let speed = 0.2;
        let density = 5;
        if (weather) {
            if (/wind|storm|thunderstorm/i.test(weather.description)) speed = 0.6;
            if (/rain/i.test(weather.description)) density = 12;
        }
        cloudSpeed = speed;
        cloudDensity = density;
        createClouds(cloudDensity);
    }

    /**
     * Returns an emoji for a given temperature value.
     * @param {number} temp - Temperature in Celsius.
     * @returns {string} Emoji character.
     */
    function getTempEmoji(temp) {
        if (temp <= 0) return '🧊';
        if (temp <= 10) return '🥶';
        if (temp <= 20) return '😊';
        if (temp <= 28) return '😎';
        if (temp <= 35) return '🥵';
        return '🔥';
    }

    // Lottie animation setup
    const lottieWeather = document.getElementById('lottie-weather');
    let lottieInstance = null;
    const lottieAnimations = {
        clear: 'https://assets10.lottiefiles.com/packages/lf20_5u4yqf2b.json',
        rain: 'https://assets10.lottiefiles.com/packages/lf20_jmBauI.json',
        thunderstorm: 'https://assets10.lottiefiles.com/packages/lf20_8gdcgL.json',
        clouds: 'https://assets10.lottiefiles.com/packages/lf20_8gdcgL.json',
        default: 'https://assets10.lottiefiles.com/packages/lf20_5u4yqf2b.json',
    };

    /**
     * Returns the Lottie animation URL for a weather condition.
     * @param {string} condition - Weather description.
     * @returns {string} Lottie animation URL.
     */
    function getLottieUrl(condition) {
        condition = condition.toLowerCase();
        if (/rain/.test(condition)) return lottieAnimations.rain;
        if (/thunderstorm|storm/.test(condition)) return lottieAnimations.thunderstorm;
        if (/clouds|cloudy/.test(condition)) return lottieAnimations.clouds;
        if (/clear|sunny/.test(condition)) return lottieAnimations.clear;
        return lottieAnimations.default;
    }

    /**
     * Loads and displays the Lottie animation for a weather condition.
     * @param {string} condition - Weather description.
     */
    function showLottieAnimation(condition) {
        const url = getLottieUrl(condition);
        if (lottieInstance) {
            lottieInstance.destroy();
            lottieInstance = null;
        }
        lottieInstance = lottie.loadAnimation({
            container: lottieWeather,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: url,
        });
    }

    /**
     * Displays current weather info in the dashboard.
     * @param {Object} weather - Weather data object.
     */
    function displayWeather(weather) {
        if (weather) {
            const emoji = getTempEmoji(weather.feelsLike);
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
            setBackground(weather.description);
            // Fade in icon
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
     * Returns mock 5-day forecast data for a city.
     * @param {string} city - City name.
     * @returns {Promise<Array>} Array of forecast day objects.
     */
    function getForecastData(city) {
        // Mock 5-day forecast data for demo
        const today = new Date();
        const days = Array.from({ length: 5 }, (_, i) => {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            return {
                date: date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }),
                temperature: 20 + i,
                icon: '01d',
                description: 'Sunny',
            };
        });
        return Promise.resolve(days);
    }

    /**
     * Displays the 5-day forecast in the dashboard.
     * @param {Array} forecast - Array of forecast day objects.
     */
    function displayForecast(forecast) {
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
            // Fade in icon
            setTimeout(() => {
                const icon = card.querySelector('.weather-icon');
                if (icon) icon.classList.add('visible');
            }, 100);
        });
    }

    /**
     * Fetches and displays weather and forecast for a city or coordinates.
     * Shows/hides loading spinner.
     * @param {string} [city] - City name.
     * @param {Object} [coords] - Optional coordinates {latitude, longitude}.
     */
    async function fetchWeather(city = 'San Francisco', coords = null) {
        if (loadingSpinner) loadingSpinner.style.display = 'flex';
        const weather = await getWeatherData(city, coords);
        displayWeather(weather);
        const forecast = await getForecastData(city);
        displayForecast(forecast);
        if (loadingSpinner) loadingSpinner.style.display = 'none';
    }

    // Geolocation on page load
    window.addEventListener('DOMContentLoaded', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                pos => {
                    const coords = pos.coords;
                    fetchWeather('', coords);
                },
                () => {
                    fetchWeather();
                }
            );
        } else {
            fetchWeather();
        }
    });

    /**
     * Returns array of recent searched cities from localStorage.
     * @returns {Array<string>} Array of city names.
     */
    function getRecentCities() {
        return JSON.parse(localStorage.getItem('recentCities') || '[]');
    }
    /**
     * Saves a city to recent cities in localStorage.
     * @param {string} city - City name to save.
     */
    function saveRecentCity(city) {
        if (!city) return;
        let cities = getRecentCities();
        city = city.trim();
        if (!cities.includes(city)) {
            cities.unshift(city);
            if (cities.length > 8) cities = cities.slice(0, 8);
            localStorage.setItem('recentCities', JSON.stringify(cities));
        }
    }
    /**
     * Renders recent city buttons under the search bar.
     */
    function renderRecentCities() {
        const cities = getRecentCities();
        recentCitiesContainer.innerHTML = '';
        cities.forEach(city => {
            const btn = document.createElement('button');
            btn.textContent = city;
            btn.addEventListener('click', () => {
                cityInput.value = city;
                fetchWeather(city);
            });
            recentCitiesContainer.appendChild(btn);
        });
    }

    // Call render on load
    renderRecentCities();

    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
            saveRecentCity(city);
            renderRecentCities();
        }
    });

    refreshBtn.addEventListener('click', () => fetchWeather(cityInput.value.trim() || 'San Francisco'));
    fetchWeather();

    // Dark mode toggle logic
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    /**
     * Applies dark mode setting from localStorage and updates toggle icon.
     */
    function applyDarkModeSetting() {
        const darkMode = localStorage.getItem('darkMode') === 'true';
        document.body.classList.toggle('dark-mode', darkMode);
        darkModeToggle.textContent = darkMode ? '☀️' : '🌙';
    }
    darkModeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', isDark);
        darkModeToggle.textContent = isDark ? '☀️' : '🌙';
    });
    applyDarkModeSetting();

    /**
     * Debounce utility to limit function calls.
     * @param {Function} fn - Function to debounce.
     * @param {number} delay - Delay in ms.
     * @returns {Function} Debounced function.
     */
    function debounce(fn, delay) {
        let timer = null;
        return function(...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), delay);
        };
    }

    // Debounced fetchWeather for input
    const debouncedFetchWeather = debounce((city) => {
        if (city) fetchWeather(city);
    }, 500);

    cityInput.addEventListener('input', function() {
        const city = cityInput.value.trim();
        debouncedFetchWeather(city);
    });
});
