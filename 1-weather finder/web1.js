    
// Weather Finder
    
    const apiKey = "328289bbaf4deb84933b8d4e78dd2a95";
    const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

    const searchBox = document.querySelector(".search input");
    const searchBtn = document.querySelector(".search button");

    const weatherIcon = document.querySelector(".weather-icon");

    async function checkWeather(city) {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        if(response.status == 404) {
            document.querySelector(".error").style.display = "block";
            document.querySelector(".weather").style.display = "none";
        } else {
            let data = await response.json();

        document.querySelector(".city").innerHTML = data.name ;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = Math.round(data.main.humidity) + "%";
        document.querySelector(".wind").innerHTML = Math.round(data.wind.speed) + " km/h";

        if(data.weather[0].main === "Clouds") {
            weatherIcon.src = "imgs1/clouds.png";
        } else if(data.weather[0].main === "Clear") {
            weatherIcon.src = "imgs1/clear.png";
        } else if(data.weather[0].main === "Rain") {
            weatherIcon.src = "imgs1/rain.png";
        } else if(data.weather[0].main === "Drizzle") {
            weatherIcon.src = "imgs1/drizzle.png";
        } else if(data.weather[0].main === "Mist") {
            weatherIcon.src = "imgs1/mist.png";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
        }

        
    }

    searchBtn.addEventListener("click", () => {
        checkWeather(searchBox.value);
    });
