// ui.js - Handles all UI updates and interactions

class WeatherUI {
    constructor() {
        this.initializeElements();
    }

    // Initialize DOM elements
    initializeElements() {
        // Input elements
        this.cityInput = document.getElementById('cityInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.locationBtn = document.getElementById('locationBtn');

        // Display elements
        this.loadingSpinner = document.getElementById('loadingSpinner');
        this.errorMessage = document.getElementById('errorMessage');
        this.errorText = document.getElementById('errorText');
        this.weatherDisplay = document.getElementById('weatherDisplay');

        // Current weather elements
        this.cityName = document.getElementById('cityName');
        this.currentDate = document.getElementById('currentDate');
        this.weatherIcon = document.getElementById('weatherIcon');
        this.currentTemp = document.getElementById('currentTemp');
        this.weatherDesc = document.getElementById('weatherDesc');
        this.feelsLike = document.getElementById('feelsLike');

        // Weather details elements
        this.windSpeed = document.getElementById('windSpeed');
        this.humidity = document.getElementById('humidity');
        this.visibility = document.getElementById('visibility');
        this.pressure = document.getElementById('pressure');

        // Forecast elements
        this.forecastCards = document.getElementById('forecastCards');
    }

    // Show loading state
    showLoading() {
        this.hideAll();
        this.loadingSpinner.classList.remove('hidden');
    }

    // Show error message
    showError(message) {
        this.hideAll();
        this.errorText.textContent = message;
        this.errorMessage.classList.remove('hidden');
    }

    // Show weather data
    showWeather() {
        this.hideAll();
        this.weatherDisplay.classList.remove('hidden');
    }

    // Hide all display states
    hideAll() {
        this.loadingSpinner.classList.add('hidden');
        this.errorMessage.classList.add('hidden');
        this.weatherDisplay.classList.add('hidden');
    }

    // Update current weather display
    updateCurrentWeather(weather) {
        this.cityName.textContent = `${weather.city}, ${weather.country}`;
        this.currentDate.textContent = this.formatDate(new Date());
        this.weatherIcon.src = weather.iconUrl;
        this.weatherIcon.alt = weather.description;
        this.currentTemp.textContent = weather.temperature;
        this.weatherDesc.textContent = weather.description;
        this.feelsLike.textContent = `Feels like ${weather.feelsLike}°C`;

        // Update weather details
        this.windSpeed.textContent = `${weather.windSpeed} km/h`;
        this.humidity.textContent = `${weather.humidity}%`;
        this.visibility.textContent = `${weather.visibility} km`;
        this.pressure.textContent = `${weather.pressure} hPa`;
    }

    // Update forecast display
    updateForecast(forecastData) {
        this.forecastCards.innerHTML = '';
        
        forecastData.forEach((day, index) => {
            const forecastCard = this.createForecastCard(day, index === 0);
            this.forecastCards.appendChild(forecastCard);
        });
    }

    // Create forecast card element
    createForecastCard(day, isToday = false) {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        
        const dayName = isToday ? 'Today' : this.formatDayName(new Date(day.date));
        
        card.innerHTML = `
            <div class="forecast-day">${dayName}</div>
            <img src="${day.iconUrl}" alt="${day.description}" class="forecast-icon">
            <div class="forecast-description">${day.description}</div>
            <div class="forecast-temps">
                <span class="forecast-high">${day.maxTemp}°</span>
                <span class="forecast-low">${day.minTemp}°</span>
            </div>
        `;
        
        return card;
    }

    // Format date for display
    formatDate(date) {
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        return date.toLocaleDateString('en-US', options);
    }

    // Format day name
    formatDayName(date) {
        return date.toLocaleDateString('en-US', { weekday: 'short' });
    }

    // Get city input value
    getCityInput() {
        return this.cityInput.value.trim();
    }

    // Clear city input
    clearCityInput() {
        this.cityInput.value = '';
    }

    // Disable/enable buttons during loading
    setButtonsDisabled(disabled) {
        this.searchBtn.disabled = disabled;
        this.locationBtn.disabled = disabled;
        
        if (disabled) {
            this.searchBtn.style.opacity = '0.6';
            this.locationBtn.style.opacity = '0.6';
        } else {
            this.searchBtn.style.opacity = '1';
            this.locationBtn.style.opacity = '1';
        }
    }

    // Add smooth transition animations
    addTransitionEffects() {
        this.weatherDisplay.style.animation = 'fadeIn 0.6s ease-in-out';
    }

    // Show success message briefly
    showSuccessMessage(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(76, 175, 80, 0.9);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            font-weight: 500;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        `;
        successDiv.textContent = message;
        
        document.body.appendChild(successDiv);
        
        // Remove after 3 seconds
        setTimeout(() => {
            successDiv.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (successDiv.parentNode) {
                    successDiv.parentNode.removeChild(successDiv);
                }
            }, 300);
        }, 3000);
    }

    // Add keyboard event listener for Enter key
    addKeyboardListeners(callback) {
        this.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                callback();
            }
        });
    }
}

// Make UI globally available
const weatherUI = new WeatherUI();