import { getCityCoordinates, getWeather } from "./store.js";
export function buttons() {
    const closeButtom = document.getElementById('close')
    const menuButtom = document.getElementById('menu')
    const aside = document.getElementById('aside')
    const article = document.getElementById('article')
    const li = document.getElementById("list")
    closeButtom.addEventListener("click", () => {
        if (closeButtom) {
            aside.classList.add('hidden')
            menuButtom.classList.remove('hidden')
            article.classList.remove('hidden')
        }
    }
    )

    menuButtom.addEventListener("click", () => {
        if (menuButtom) {
            aside.classList.remove('hidden')
            aside.classList.remove('hidden')
            article.classList.add('hidden')
        }
    }
    )
    li.addEventListener("click", () => {
        aside.classList.add('hidden')
        menuButtom.classList.remove('hidden')
        article.classList.remove('hidden')
    })

}

export function meteo() {

    const searchWeatherBtn = document.getElementById("search-weather-btn")
    const weatherResult = document.getElementById("weather-result")
    const cityInput = document.getElementById("city-input")

    searchWeatherBtn.addEventListener("click", async () => {

        const cityName = cityInput.value.trim();
        console.log(cityName)
        if (cityName === "") {
            weatherResult.textContent = "Veuillez saisir le nom d'une ville.";
            return;
        }

        weatherResult.textContent = "Chargement des donnees météo...";

        try {
            const city = await getCityCoordinates(cityName);//Geocoding adress to coordination
            //Geocoding is the process of converting text-based location descriptions, 

            if (city === null) {
                weatherResult.textContent = "City not found";
                return;
            }

            const weather = await getWeather(city.latitude, city.longitude);

            weatherResult.innerHTML = `
            <h3 class="text-xl font-bold text-green-700">Le METEO a ${city.name} :</h3>
            <p class="text-red-700" >Temperature : ${weather.temperature_2m}°C</p>
            <p class="text-gray-700">Vitesse du vent : ${weather.wind_speed_10m} km/h</p>
            <p class="text-sky-700">Precipitations : ${weather.precipitation} mm</p>
        `;

        } catch (error) {
            weatherResult.textContent = "Impossible de charger les donnees météo. Veuillez reessayer.";
        }

    });

}