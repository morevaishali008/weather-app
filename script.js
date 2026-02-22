async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const weatherDiv = document.getElementById("weatherInfo");
    const errorDiv = document.getElementById("errorMsg");

    weatherDiv.innerHTML = "";
    errorDiv.innerHTML = "";

    if (city === "") {
        errorDiv.innerText = "Please enter a city name.";
        return;
    }

    try {
        // Step 1: Get latitude & longitude from city name
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            errorDiv.innerText = "City not found.";
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // Step 2: Get weather data
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const weatherData = await weatherResponse.json();

        const weather = weatherData.current_weather;

        weatherDiv.innerHTML = `
            <p><strong>📍 Location:</strong> ${name}, ${country}</p>
            <p><strong>🌡 Temperature:</strong> ${weather.temperature} °C</p>
            <p><strong>💨 Wind Speed:</strong> ${weather.windspeed} km/h</p>
            <p><strong>⛅ Condition:</strong> ${getCondition(weather.weathercode)}</p>
        `;
    } catch (error) {
        errorDiv.innerText = "Error fetching weather data.";
        console.error(error);
    }
}

function getCondition(code) {
    if (code === 0) return "Clear Sky ☀️";
    if (code <= 2) return "Partly Cloudy ⛅";
    if (code <= 48) return "Fog 🌫️";
    if (code <= 67) return "Rain 🌧️";
    if (code <= 77) return "Snow ❄️";
    return "Cloudy ☁️";
}