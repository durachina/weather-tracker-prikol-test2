"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// Класс для управления приложением погоды
class WeatherApp {
    constructor() {
        this.apiKey = "d9a78d5186d5bc0c81ad9aa53716db87";
        this.apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
        this.elements = this.initializeElements();
        this.bindEvents();
    }
    // Инициализация DOM элементов
    initializeElements() {
        return {
            cityInput: document.querySelector(".search input"),
            searchBtn: document.querySelector(".search button"),
            errorMessage: document.querySelector(".error"),
            weather: document.querySelector(".weather"),
            weatherIcon: document.querySelector(".weather-icon"),
            temperature: document.querySelector(".temp"),
            cityName: document.querySelector(".city"),
            humidity: document.querySelector(".humidity"),
            windSpeed: document.querySelector(".wind")
        };
    }
    // Привязка обработчиков событий
    bindEvents() {
        this.elements.searchBtn.addEventListener("click", () => {
            this.checkWeather(this.elements.cityInput.value);
        });
        // Обработка нажатия Enter в поле ввода
        this.elements.cityInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                this.checkWeather(this.elements.cityInput.value);
            }
        });
    }
    // Показать сообщение об ошибке
    showError() {
        this.elements.errorMessage.style.display = "block";
        this.elements.weather.style.display = "none";
    }
    // Скрыть сообщение об ошибке
    hideError() {
        this.elements.errorMessage.style.display = "none";
    }
    // Показать блок с погодой
    showWeather() {
        this.elements.weather.style.display = "block";
        this.hideError();
    }
    // Обновить интерфейс с данными о погоде
    updateWeatherUI(data) {
        this.elements.cityName.textContent = data.name;
        this.elements.temperature.textContent = `${Math.round(data.main.temp)}°C`;
        this.elements.humidity.textContent = `${data.main.humidity}%`;
        this.elements.windSpeed.textContent = `${data.wind.speed} км/ч`;
        // Обновление иконки погоды в зависимости от условий
        const weatherMain = data.weather[0].main;
        this.updateWeatherIcon(weatherMain);
    }
    // Обновление иконки погоды
    updateWeatherIcon(weatherCondition) {
        let iconPath;
        switch (weatherCondition) {
            case "Clouds":
                iconPath = "images/clouds.png";
                break;
            case "Clear":
                iconPath = "images/clear.png";
                break;
            case "Rain":
                iconPath = "images/rain.png";
                break;
            case "Drizzle":
                iconPath = "images/drizzle.png";
                break;
            case "Mist":
                iconPath = "images/mist.png";
                break;
            case "Snow":
                iconPath = "images/snow.png";
                break;
            default:
                iconPath = "images/clouds.png"; // Иконка по умолчанию
        }
        this.elements.weatherIcon.src = iconPath;
    }
    // Проверка погоды для указанного города
    checkWeather(city) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!city.trim()) {
                this.showError();
                return;
            }
            try {
                const response = yield fetch(`${this.apiUrl}${city}&appid=${this.apiKey}`);
                if (response.status === 404) {
                    this.showError();
                    return;
                }
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = yield response.json();
                this.updateWeatherUI(data);
                this.showWeather();
            }
            catch (error) {
                console.error("Ошибка при получении данных:", error);
                this.showError();
            }
        });
    }
}
// Инициализация приложения после загрузки DOM
document.addEventListener("DOMContentLoaded", () => {
    new WeatherApp();
});
