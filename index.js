let btn = document.getElementById("searchBtn");
let locationInput = document.getElementById("locationInput");
const apiKey = "7b4a665e57dc09bb86a63db1656a6b37".trim();

btn.addEventListener("click", function() {
    let locationValue = locationInput.value.trim();
    locationInput.value = "";
    fetchWeatherData(locationValue);
});

async function fetchWeatherData(location) {
    try {
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`);
        let data = await response.json();
        displayRes(data);
        console.log(data);
        
    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}

function displayRes(data) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = ""; // Clear previous results

    if (data.cod !== 200) {
        resultsDiv.innerHTML = `<p>City not found. Try again!</p>`;
        return;
    }

    let weatherInfo = document.createElement("div");
    weatherInfo.setAttribute("class", "weatherInfo");
    weatherInfo.innerHTML = `
        <div class="tempResult">
            <h1>${data.main.temp}°C</h1>
            <p>${data.name}</p>
        </div>
        <div class="weatherDetails">
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${(data.wind.speed * 3.6).toFixed(2)} km/h</p>
            <p>Condition: ${data.weather[0].description}</p>
        </div>
    `;
    resultsDiv.appendChild(weatherInfo);
}


document.getElementById("currentLocation").addEventListener("click", function() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                let lat = position.coords.latitude;
                let lon = position.coords.longitude;
                console.log("Your location:", lat, lon);

                // Fetch weather by coordinates
                fetchWeatherByCoords(lat, lon);
            },
            function(error) {
                console.error("Error getting location:", error);
                alert("Unable to get your location. Please allow location access.");
            }
        );
    } else {
        alert("Geolocation is not supported by your browser.");
    }
});

// New function for coords
async function fetchWeatherByCoords(lat, lon) {
    try {
        let response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );
        let data = await response.json();
        displayRes(data);
        console.log(data);
    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}
