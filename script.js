const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

const weatherInfoSection = document.querySelector(".weather-info");
const searchCity = document.querySelector(".search-city");
const notFound = document.querySelector(".not-found");

const cityNameElem = document.querySelector(".country-txt");
const tempElem = document.querySelector(".temp-txt");
const weatherStatusElem = document.querySelector(".condition-txt");
const humidityElem = document.querySelector(".humidity-value-txt");
const windSpeedElem = document.querySelector(".WInd-value-txt");
const weatherImgElem = document.querySelector(".weather-icon");
const dateElem = document.querySelector(".current-date-txt");


const forecastContainer = document.querySelector(".forecast-items-container");


const apiKey = "2903604ea0a9b5e68c4b198386843346";

searchBtn.addEventListener("click", () => {
    if(cityInput.value.trim() != "") {
        updateWeatherInfo(cityInput.value);
        cityInput.value = "";
        cityInput.blur();
    }
});
cityInput.addEventListener("keypress", (event) => {
    if(event.key === "Enter" && cityInput.value.trim() != "") {
        updateWeatherInfo(cityInput.value);
        cityInput.value = "";
        cityInput.blur();
    }
});
async function getFetchData(type,city) {
    
    const apiUrl = `https://api.openweathermap.org/data/2.5/${type}?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiUrl);
    const data =  await response.json();
    
    return data;
    

}

function getWeatherIcon(id) {
    if(id <= 232) return "thunderstorm";
    else if(id <= 321) return "drizzle";
    else if(id <= 531) return "rain";
    else if(id <= 622) return "snow";
    else if(id <= 781) return "atmosphere";
    else if(id == 800) return "clear";
    else if(id <= 804) return "clouds";
    else return "clear";
}

async function updateWeatherInfo(city) {
    type = "weather";
    const weatherData = await getFetchData(type,city);
    if(weatherData.cod == "404") {
        showDisplaySection(notFound);
        console.log("404");
        
        return
    }
    //data assignment
    const {
        name,
        sys:{ country },
        main: { temp, humidity },
        weather: [ { id, main } ],
        wind: { speed }
    } = weatherData;
    
    cityNameElem.textContent = `${name}, ${country}`;
    tempElem.textContent = `${Math.round(temp)}°C`;
    weatherStatusElem.textContent = main;
    humidityElem.textContent = `${humidity}%`;
    windSpeedElem.textContent = `${speed} M/s`;
    weatherImgElem.src ="assets/weather/"+getWeatherIcon(id)+".svg";
    dateElem.textContent = new Date().toDateString().slice(0, 10);
    
    showDisplaySection(weatherInfoSection);
    await updateForecast(city);
}   
async function updateForecast(city) {

    const forecastData = await getFetchData("forecast",city);
    const timeNow = new Date().toISOString().split("T")[0];
    const timeTaken = "12:00:00";
    forecastContainer.innerHTML = "";
    
    forecastData.list.forEach( forecastWeather => {
        if(forecastWeather.dt_txt.includes(timeTaken) && !forecastWeather.dt_txt.includes(timeNow)) {
            updateForecastCard(forecastWeather);
        }
    });
}
function updateForecastCard(forecastWeather) {
    const{
        dt_txt: date,
        main: { temp },
        weather: [ { id } ]
    }= forecastWeather;

    const dateObj = new Date(date);
    const options = { day: '2-digit', month: 'short' };
    const formattedDate = dateObj.toLocaleDateString('en-US', options);
    
    const forecastItem =`
        <div class="forecast-item">
            <h5 class="forecast-item-date regular-txt">${formattedDate}</h5>
            <img src="assets/weather/${getWeatherIcon(id)}.svg" alt="" class="forecast-item-img">
            <h5 class="forecast-item-temp">${Math.round(temp)}°C</h5>
        </div>
    `;
    forecastContainer.insertAdjacentHTML("beforeend",forecastItem);
}
function showDisplaySection(section) {
    weatherInfoSection.style.display = "none";
    searchCity.style.display = "none";
    notFound.style.display = "none";
    section.style.display = "flex";
}