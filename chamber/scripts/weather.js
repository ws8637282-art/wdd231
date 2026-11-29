
const API_KEY = "YOUR_API_KEY_HERE";

// Apia, Samoa
const LATITUDE = -13.8333;
const LONGITUDE = -171.7667;

const currentWeather = document.querySelector("#current-weather");
const forecastContainer = document.querySelector("#forecast");

const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${LATITUDE}&lon=${LONGITUDE}&appid=${API_KEY}&units=metric`;

const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?lat=${LATITUDE}&lon=${LONGITUDE}&appid=${API_KEY}&units=metric`;

// GET CURRENT WEATHER
async function getCurrentWeather() {
    try {
        const response = await fetch(weatherURL);

        if (!response.ok) {
            throw new Error("Unable to get current weather.");
        }

        const data = await response.json();

        const temperature = Math.round(data.main.temp);
        const description = data.weather[0].description;
        const icon = data.weather[0].icon;

        currentWeather.innerHTML = `
            <h3>Apia, Samoa</h3>

            <div class="weather-current-details">
                <img
                    src="https://openweathermap.org/img/wn/${icon}@2x.png"
                    alt="${description}"
                >

                <div>
                    <p class="temperature">${temperature}&deg;C</p>
                    <p>${description}</p>
                </div>
            </div>
        `;

    } catch (error) {
        currentWeather.textContent =
            "Weather information is currently unavailable.";
        console.error(error);
    }
}

// GET THREE-DAY FORECAST
async function getForecast() {
    try {
        const response = await fetch(forecastURL);

        if (!response.ok) {
            throw new Error("Unable to get weather forecast.");
        }

        const data = await response.json();

        // Group forecast readings by date.
        const dailyForecast = {};

        data.list.forEach(item => {
            const date = item.dt_txt.split(" ")[0];

            if (!dailyForecast[date]) {
                dailyForecast[date] = {
                    temperatures: [],
                    descriptions: [],
                    icons: []
                };
            }

            dailyForecast[date].temperatures.push(item.main.temp);
            dailyForecast[date].descriptions.push(item.weather[0].description);
            dailyForecast[date].icons.push(item.weather[0].icon);
        });

        // Exclude today and get the next three days.
        const today = new Date().toLocaleDateString("en-CA", {
            timeZone: "Pacific/Apia"
        });

        const dates = Object.keys(dailyForecast)
            .filter(date => date > today)
            .sort()
            .slice(0, 3);

        if (dates.length === 0) {
            throw new Error("No forecast data available.");
        }

        forecastContainer.innerHTML = "";

        dates.forEach(date => {
            const day = dailyForecast[date];

            const averageTemperature = Math.round(
                day.temperatures.reduce((total, temp) => total + temp, 0) /
                day.temperatures.length
            );

            const minTemperature = Math.round(
                Math.min(...day.temperatures)
            );

            const maxTemperature = Math.round(
                Math.max(...day.temperatures)
            );

            // Use the weather description closest to midday.
            const middayIndex = day.descriptions.length > 4 ? 4 : 0;

            const description = day.descriptions[middayIndex];
            const icon = day.icons[middayIndex];

            const formattedDate = new Date(
                `${date}T12:00:00+13:00`
            ).toLocaleDateString("en-US", {
                weekday: "long",
                timeZone: "Pacific/Apia"
            });

            const card = document.createElement("div");
            card.classList.add("forecast-card");

            card.innerHTML = `
                <h4>${formattedDate}</h4>

                <img
                    src="https://openweathermap.org/img/wn/${icon}.png"
                    alt="${description}"
                >

                <p>${description}</p>

                <p><strong>${averageTemperature}&deg;C average</strong></p>

                <p>Low: ${minTemperature}&deg;C</p>
                <p>High: ${maxTemperature}&deg;C</p>
            `;

            forecastContainer.appendChild(card);
        });

    } catch (error) {
        forecastContainer.textContent =
            "Forecast information is currently unavailable.";
        console.error(error);
    }
}

// RUN WEATHER FUNCTIONS
getCurrentWeather();
getForecast();
