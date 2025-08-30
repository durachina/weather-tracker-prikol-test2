document.addEventListener('DOMContentLoaded', function() {
    // Конфигурация
    const config = {
        apiKey: "d9a78d5186d5bc0c81ad9aa53716db87",
        apiUrl: "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=",
        weatherIcons: {
            Clouds: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iNDUiIGZpbGw9IiM4Q0FFREYiLz4KICA8cGF0aCBkPSJNNjUgMjVINDMuOTYzYy01LjUyIDAtMTAgNC40OC0xMCAxMHM0LjQ4IDEwIDEwIDEwSDY1YzUuNTIgMCAxMC00LjQ4IDEwLTEwcy00LjQ4LTEwLTEwLTEweiIgZmlsbD0iI0ZGRiIvPgo8L3N2Zz4=",
            Clear: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iNDUiIGZpbGw9IiNGRkU2OEMiLz4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSIzNSIgZmlsbD0iI0ZGRkZGRiIvPgo8L3N2Zz4=",
            Rain: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iNDUiIGZpbGw9IiM4Q0FFREYiLz4KICA8cGF0aCBkPSJNNjUgMjVINDMuOTYzYy01LjUyIDAtMTAgNC40OC0xMCAxMHM0LjQ4IDEwIDEwIDEwSDY1YzUuNTIgMCAxMC00LjQ4IDEwLTEwcy00LjQ4LTEwLTEwLTEweiIgZmlsbD0iI0ZGRiIvPgogIDxwYXRoIGQ9Ik0zNSA3NWw1IDE1TTUwIDcwbDUgMTVNNjUgNjVsNSAyMCIgc3Ryb2tlPSIjNUI1NDhBIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4=",
            Mist: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iNDUiIGZpbGw9IiNERUVGRkYiIG9wYWNpdHk9IjAuNyIvPgogIDxwYXRoIGQ9Ik0yNSA1MGg1ME0yNSA0MGg1ME0yNSA2MGg1MCIgc3Ryb2tlPSIjNUI1NDhBIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4=",
            Snow: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iNDUiIGZpbGw9IiNERUVGRkYiLz4KICA8cGF0aCBkPSJNNjUgMjVINDMuOTYzYy01LjUyIDAtMTAgNC40OC0xMCAxMHM0LjQ4IDEwIDEwIDEwSDY1YzUuNTIgMCAxMC00LjQ4IDEwLTEwcy00LjQ4LTEwLTEwLTEweiIgZmlsbD0iI0ZGRiIvPgogIDxjaXJjbGUgY3g9IjM1IiBjeT0iNzUiIHI9IjMiIGZpbGw9IiNGRkYiLz4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjgwIiByPSIzIiBmaWxsPSIjRkZGIi8+CiAgPGNpcmNsZSBjeD0iNjUiIGN5PSI3NSIgcj0iMyIgZmlsbD0iI0ZGRiIvPgo8L3N2Zz4=",
            Drizzle: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iNDUiIGZpbGw9IiM4Q0FFREYiLz4KICA8cGF0aCBkPSJNNjUgMjVINDMuOTYzYy01LjUyIDAtMTAgNC40OC0xMCAxMHM0LjQ4IDEwIDEwIDEwSDY1YzUuNTIgMCAxMC00LjQ4IDEwLTEwcy00LjQ4LTEwLTEwLTEweiIgZmlsbD0iI0ZGRiIvPgogIDxwYXRoIGQ9Ik0zNSA3NWw1IDVNNTAgNzBsNSA1TTY1IDY1bDUgOCIgc3Ryb2tlPSIjNUI1NDhBIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4=",
            Thunderstorm: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iNDUiIGZpbGw9IiM0QjU3NkEiLz4KICA8cGF0aCBkPSJNNjUgMjVINDMuOTYzYy01LjUyIDAtMTAgNC40OC0xMCAxMHM0LjQ4IDEwIDEwIDEwSDY1YzUuNTIgMCAxMC00LjQ4IDEwLTEwcy00LjQ4LTEwLTEwLTEweiIgZmlsbD0iI0ZGRiIvPgogIDxwYXRoIGQ9Ik00NSA3MEw2NSA1NU01NSA3MEw3NSA1NSIgc3Ryb2tlPSIjRkZFRjBDIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4="
        }
    };

    // Элементы DOM
    const elements = {
        cityInput: document.getElementById('city-input'),
        searchBtn: document.getElementById('search-btn'),
        errorMessage: document.getElementById('error-message'),
        loading: document.getElementById('loading'),
        weather: document.getElementById('weather'),
        weatherIcon: document.getElementById('weather-icon'),
        temperature: document.getElementById('temperature'),
        cityName: document.getElementById('city-name'),
        humidity: document.getElementById('humidity'),
        windSpeed: document.getElementById('wind-speed')
    };

    // Функции
    function showError() {
        elements.errorMessage.style.display = 'block';
        elements.weather.style.display = 'none';
        elements.weather.classList.remove('show');
        elements.loading.style.display = 'none';
    }

    function hideError() {
        elements.errorMessage.style.display = 'none';
    }

    function showLoading() {
        elements.loading.style.display = 'block';
        elements.weather.style.display = 'none';
        elements.weather.classList.remove('show');
        hideError();
    }

    function hideLoading() {
        elements.loading.style.display = 'none';
    }

    function showWeather() {
        elements.weather.style.display = 'block';
        setTimeout(() => {
            elements.weather.classList.add('show');
        }, 10);
    }

    function updateWeatherUI(data) {
        elements.cityName.textContent = data.name;
        elements.temperature.textContent = `${Math.round(data.main.temp)}°C`;
        elements.humidity.textContent = `${data.main.humidity}%`;
        elements.windSpeed.textContent = `${data.wind.speed} км/ч`;
        
        const weatherMain = data.weather[0].main;
        elements.weatherIcon.src = config.weatherIcons[weatherMain] || config.weatherIcons.Clouds;
    }

    async function checkWeather(city) {
        if (!city) {
            showError();
            return;
        }

        showLoading();

        try {
            const response = await fetch(`${config.apiUrl}${city}&appid=${config.apiKey}`);
            
            if (response.status === 404) {
                showError();
                return;
            }

            const data = await response.json();
            
            updateWeatherUI(data);
            hideError();
            hideLoading();
            showWeather();
        } catch (error) {
            console.error('Ошибка при получении данных:', error);
            showError();
        }
    }

    // Обработчики событий
    elements.searchBtn.addEventListener('click', () => {
        checkWeather(elements.cityInput.value.trim());
    });

    elements.cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkWeather(elements.cityInput.value.trim());
        }
    });

    // Инициализация
    elements.cityInput.focus();
});