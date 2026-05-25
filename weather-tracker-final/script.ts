// Интерфейсы для типизации данных
interface WeatherData {
    name: string;
    main: {
        temp: number;
        humidity: number;
    };
    wind: {
        speed: number;
    };
    weather: Array<{
        main: string;
    }>;
}

interface DOMElements {
    cityInput: HTMLInputElement;
    searchBtn: HTMLButtonElement;
    errorMessage: HTMLDivElement;
    weather: HTMLDivElement;
    weatherIcon: HTMLImageElement;
    temperature: HTMLHeadingElement;
    cityName: HTMLHeadingElement;
    humidity: HTMLParagraphElement;
    windSpeed: HTMLParagraphElement;
}

// Класс для управления приложением погоды
class WeatherApp {
    private readonly apiKey: string = "d9a78d5186d5bc0c81ad9aa53716db87";
    private readonly apiUrl: string = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
    
    private elements: DOMElements;

    constructor() {
        this.elements = this.initializeElements();
        this.bindEvents();
    }

    // Инициализация DOM элементов
    private initializeElements(): DOMElements {
        return {
            cityInput: document.querySelector(".search input") as HTMLInputElement,
            searchBtn: document.querySelector(".search button") as HTMLButtonElement,
            errorMessage: document.querySelector(".error") as HTMLDivElement,
            weather: document.querySelector(".weather") as HTMLDivElement,
            weatherIcon: document.querySelector(".weather-icon") as HTMLImageElement,
            temperature: document.querySelector(".temp") as HTMLHeadingElement,
            cityName: document.querySelector(".city") as HTMLHeadingElement,
            humidity: document.querySelector(".humidity") as HTMLParagraphElement,
            windSpeed: document.querySelector(".wind") as HTMLParagraphElement
        };
    }

    // Привязка обработчиков событий
    private bindEvents(): void {
        this.elements.searchBtn.addEventListener("click", () => {
            this.checkWeather(this.elements.cityInput.value);
        });

        // Обработка нажатия Enter в поле ввода
        this.elements.cityInput.addEventListener("keypress", (e: KeyboardEvent) => {
            if (e.key === "Enter") {
                this.checkWeather(this.elements.cityInput.value);
            }
        });
    }

    // Показать сообщение об ошибке
    private showError(): void {
        this.elements.errorMessage.style.display = "block";
        this.elements.weather.style.display = "none";
    }

    // Скрыть сообщение об ошибке
    private hideError(): void {
        this.elements.errorMessage.style.display = "none";
    }

    // Показать блок с погодой
    private showWeather(): void {
        this.elements.weather.style.display = "block";
        this.hideError();
    }

    // Обновить интерфейс с данными о погоде
    private updateWeatherUI(data: WeatherData): void {
        this.elements.cityName.textContent = data.name;
        this.elements.temperature.textContent = `${Math.round(data.main.temp)}°C`;
        this.elements.humidity.textContent = `${data.main.humidity}%`;
        this.elements.windSpeed.textContent = `${data.wind.speed} км/ч`;

        // Обновление иконки погоды в зависимости от условий
        const weatherMain = data.weather[0].main;
        this.updateWeatherIcon(weatherMain);
    }

    // Обновление иконки погоды
    private updateWeatherIcon(weatherCondition: string): void {
        let iconPath: string;
        
        switch(weatherCondition) {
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
    private async checkWeather(city: string): Promise<void> {
        if (!city.trim()) {
            this.showError();
            return;
        }

        try {
            const response = await fetch(`${this.apiUrl}${city}&appid=${this.apiKey}`);

            if (response.status === 404) {
                this.showError();
                return;
            }

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: WeatherData = await response.json();
            this.updateWeatherUI(data);
            this.showWeather();

        } catch (error) {
            console.error("Ошибка при получении данных:", error);
            this.showError();
        }
    }
}

// Инициализация приложения после загрузки DOM
document.addEventListener("DOMContentLoaded", () => {
    new WeatherApp();
});