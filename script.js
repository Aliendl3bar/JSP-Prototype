// My api key 
const apiKey = "2903604ea0a9b5e68c4b198386843346";

//html elements;
const wthContainer = document.getElementById("weather");
const city = document.getElementById("city");
const error = document.getElementById("error");

const units = "metric";
//check if units are metric or imperial
let tempSymbol = units === "metric" ? "°C" : "°F";


async function fetchWeather() {
    try {
        wthContainer.innerHTML = "";
        city.innerHTML = "";
        error.innerHTML = "";

        const cnt =5;
        const cityName = document.getElementById("cityInput").value;

        const apiUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&cnt=${cnt}&units=${units}&appid=${apiKey}`;
    
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.cod === "400" || data.cod === "404") {
            error.innerHTML = `Not a valid city name. Please try again.`;
        }
        data.list.forEach(hourlyWeatherData => {
            const hourlyWeatherDataDiv = createWeatherDescription(hourlyWeatherData);
            wthContainer.appendChild(hourlyWeatherDataDiv);
        });
        city.innerHTML = `Hourly Weather for ${data.city.name}`;
    
    }catch (error) {
        console.error("Error");
    }
}

function convertToLocalTime(dt) {

    // converts to milliseconds
    //automatically create  a date object in local time zone
    const date = new Date(dt * 1000);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based, so add 1
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours() % 12 || 12).padStart(2, '0'); // Convert 24-hour to 12-hour format
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    const period = date.getHours() >= 12 ? 'PM' : 'AM'; // Determine AM/PM

    // Formatted date string in the format: YYYY-MM-DD hh:mm:ss AM/PM
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds} ${period}`;

}


function createWeatherDescription(weatherData) {
    const { main, dt } = weatherData;

    const description = document.createElement("div");
    const convertedDateAndTime = convertToLocalTime(dt);

    // '2023-11-07 07:00:00 PM'
    description.innerHTML = `
        <div class = "weather_description">${main.temp}${tempSymbol} - ${convertedDateAndTime.substring(10)} - ${convertedDateAndTime.substring(5, 10)} </div>
    `;
    return description;
}