/**
 * API module: Handles weather and forecast data fetching (mock for demo).
 */

/**
 * Fetches weather data for a city or coordinates (mock for demo).
 * @param {string} city - City name.
 * @param {Object} [coords] - Optional coordinates {latitude, longitude}.
 * @returns {Promise<Object>} Weather data object.
 */
export function getWeatherData(city, coords) {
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
 * Returns mock 5-day forecast data for a city.
 * @param {string} city - City name.
 * @returns {Promise<Array>} Array of forecast day objects.
 */
export function getForecastData(city) {
    const today = new Date();
    const days = Array.from({ length: 5 }, (_, i) => {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        // Use date-fns for formatting
        const weekday = window.dateFns ? window.dateFns.format(date, 'EEEE') : date.toLocaleDateString(undefined, { weekday: 'short' });
        const formattedDate = window.dateFns ? window.dateFns.format(date, 'MMM d') : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
        return {
            date: `${weekday}, ${formattedDate}`,
            temperature: 20 + i,
            icon: '01d',
            description: 'Sunny',
        };
    });
    return Promise.resolve(days);
}
