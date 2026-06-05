const apiKey = "d1845658f92b31c64bd94f06f7188c9c";

const apiUrl =
    "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const input = document.querySelector(".input");
const btn = document.querySelector(".btn");
const icon = document.querySelector(".icon");
const temp = document.querySelector(".temp");
const city = document.querySelector(".city");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");

const loader = document.querySelector(".loader");
const weatherBox = document.querySelector(".weather");
const errorBox = document.querySelector(".error");

function changeBackground(weather) {

    if (weather === "Clear") {
        document.body.style.backgroundImage =
            "url('images/clear.png')";
    }

    else if (weather === "Clouds") {
        document.body.style.backgroundImage =
            "url('images/clouds.png')";
    }

    else if (weather === "Rain") {
        document.body.style.backgroundImage =
            "url('images/rain.png')";
    }

    else if (weather === "Snow") {
        document.body.style.backgroundImage =
            "url('images/snow.png')";
    }

    else {
        document.body.style.backgroundImage =
            "url('images/mist.png')";
    }

    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
}

async function checkWeather(cityName) {

    loader.style.display = "block";
    weatherBox.style.display = "none";

    try {

        const response =
            await fetch(apiUrl + cityName + `&appid=${apiKey}`);

        const data = await response.json();

        console.log(data);

        if (data.cod == "404") {

            loader.style.display = "none";
            weatherBox.style.display = "none";
            errorBox.style.display = "block";

            return;
        } else {
            errorBox.style.display = "none";
            weatherBox.style.display = "block";
        }

        city.textContent = data.name;

        temp.textContent =
            Math.round(data.main.temp) + "°C";

        humidity.textContent =
            data.main.humidity + "%";

        wind.textContent =
            data.wind.speed + " km/h";
        const weather = data.weather[0].main;

        changeBackground(weather);

        if (weather === "Clear") {
            icon.src =
                "https://cdn-icons-png.flaticon.com/512/869/869869.png";
        }

        else if (weather === "Clouds") {
            icon.src =
                "https://cdn-icons-png.flaticon.com/512/414/414825.png";
        }

        else if (weather === "Rain") {
            icon.src =
                "https://cdn-icons-png.flaticon.com/512/3351/3351979.png";
        }

        else if (weather === "Snow") {
            icon.src =
                "https://cdn-icons-png.flaticon.com/512/642/642102.png";
        }

        else {
            icon.src =
                "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";
        }

        localStorage.setItem("city", cityName);

        loader.style.display = "none";
        weatherBox.style.display = "block";

    }

    catch (error) {

        loader.style.display = "none";
        weatherBox.style.display = "block";

        console.log(error);
        alert("Something went wrong!");

    }
}


btn.addEventListener("click", () => {

    if (input.value.trim() !== "") {
        checkWeather(input.value);
    }

});

input.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        if (input.value.trim() !== "") {
            checkWeather(input.value);
        }

    }

});

const savedCity = localStorage.getItem("city");

if (savedCity) {

    input.value = savedCity;
    checkWeather(savedCity);

}

