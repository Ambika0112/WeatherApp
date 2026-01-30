
document.addEventListener("DOMContentLoaded", () => {


const content = document.getElementById('content');
const weatherImg = document.getElementById('weather-img');

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const cityName = document.getElementById('city-name');
const currentDate = document.getElementById('current-date');
const temp = document.getElementById('temp');
const weatherDesc = document.getElementById('weather-desc');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const feelsLike = document.getElementById('feels-like');
const pressure = document.getElementById('pressure');
const sunrise = document.getElementById('sunrise');
const sunset = document.getElementById('sunset');
const savedList = document.getElementById('saved-list');

const saveBtn = document.getElementById('save-btn');

  weatherImg.src = "https://openweathermap.org/img/wn/50d@2x.png";

const API_KEY = 'd9543bda5297b3ae8729aec719517970';

let city = ""
let data = {}
let savedListArr = JSON.parse(localStorage.getItem('savedCities')) || [];

function displayData(data) {
    if (data.cod == 200) {
        content.style.display = "flex";
        cityName.innerHTML = data.name;

        const date = new Date(data.dt * 1000);
        const options = { weekday: 'long', day: 'numeric', month: 'short' };
        currentDate.innerHTML = date.toLocaleDateString('en-US', options);
        temp.innerHTML = Math.round(data.main.temp) + " °C";
        weatherImg.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        console.log("hi......"+weatherImg.src);
        weatherDesc.innerHTML = data.weather[0].description;
        windSpeed.innerHTML = data.wind.speed + " m/s";

        feelsLike.innerHTML = Math.round(data.main.feels_like) + " °C";
        humidity.innerHTML = data.main.humidity + "%";

        pressure.innerHTML = data.main.pressure + " hPa";
        const sunriseTime = new Date(data.sys.sunrise * 1000);
        const sunsetTime = new Date(data.sys.sunset * 1000);
        sunrise.innerHTML = sunriseTime.toLocaleTimeString();
        sunset.innerHTML = sunsetTime.toLocaleTimeString();

        updateSavedList();
    } else {
        alert("City not found!");
    }
}

function updateSavedList() {
    savedList.innerHTML = "";
    savedListArr.forEach((city) => {
        let div = document.createElement("div");
        div.innerHTML = city;
        div.className = "saved-city-item";
        div.addEventListener("click", () => {
            fetchWeatherData(city);
        });
        savedList.appendChild(div);
    });
}

function errorMessage(error) {
    console.log(error);
    alert("Error fetching weather data!");
}

async function fetchWeatherData(city) {
    stored = localStorage.getItem(city)
    console.log(stored)
    if (stored != null) {
        displayData(JSON.parse(stored));
    } else {
        try {
            console.log("Api call\n")
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
            data = await response.json();
            displayData(data);
        } catch (error) {
            errorMessage(error);
        }
    }

}

document.addEventListener("keypress", (e) => {
    if (e.key == "Enter") {
        city = cityInput.value;
        cityInput.value = ""
        if (city.trim() != "") {
            fetchWeatherData(city);
        }
    }
})

searchBtn.addEventListener("click", () => {
    city = cityInput.value;
    cityInput.value = ""
    if (city.trim() != "") {
        fetchWeatherData(city);
    }
})

saveBtn.addEventListener("click", () => {
    if (city != "" && data.cod == 200) {
        if (!savedListArr.includes(city)) {
            savedListArr.push(city);
            localStorage.setItem(city, JSON.stringify(data));
            updateSavedList();
        }
    }
})



updateSavedList();

});

