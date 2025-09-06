// app.js - Main application controller

class WeatherApp {
    constructor() {
        this.api = weatherAPI;
        this.ui = weatherUI;
        this.initializeApp();
    }

    // Initialize the application
    initializeApp() {
        this.setupEventListeners();
        this.loadDefaultLocation();
    }

    // Set up event listeners
    setupEventListeners() {
        // Search button click
        this.ui.searchBtn.addEventListener('click', () => {
            this.handleCitySearch();
        });

        // Location button click
        this.ui.locationBtn.addEventListener('click', () => {
            this.handleLocationSearch();
        });

        // Enter key in search input
        this.ui.addKeyboardListeners(() => {
            this.handleCitySearch();
        });
    }

    // Handle city search
    async handleCitySearch() {
        const city = this.ui.getCityInput();
        
        if (!city) {
            this.ui.showError('Please enter a city name');
            return;
        }

        await this.searchWeatherByCity(city);
    }

    // Handle location-based search
    async handleLocationSearch() {
        try {
            this.ui.showLoading();
            this.ui.setButtonsDisabled(true);

            const location = await this.api.getCurrentLocation();
            await this.searchWeatherByCoords(location.latitude, location.longitude);
            
        } catch (error) {
            this.ui.showError(error.message);
        } finally {
            this.ui.setButtonsDisabled(false);
        }
    }

    // Search weather by city name
    async searchWeatherByCity(city) {
        try {
            this.ui.showLoading();
            this.ui.setButtonsDisabled(true);

            // Fetch current weather and forecast in parallel
            const [currentWeather, forecast] = await Promise.all([
                this.api.getCurrentWeather(city),
                this.api.getForecast(city)
            ]);

            // Update UI with weather data
            this.ui.updateCurrentWeather(currentWeather);
            this.ui.updateForecast(forecast);
            this.ui.showWeather();
            this.ui.addTransitionEffects();

            // Clear search input and show success message
            this.ui.clearCityInput();
            this.ui.showSuccessMessage(`Weather loaded for ${currentWeather.city}`);

        } catch (error) {
            this.ui.showError(error.message);
        } finally {
            this.ui.setButtonsDisabled(false);
        }
    }

    // Search weather by coordinates
    async searchWeatherByCoords(lat, lon) {
        try {
            this.ui.showLoading();
            this.ui.setButtonsDisabled(true);

            // Fetch current weather and forecast in parallel
            const [currentWeather, forecast] = await Promise.all([
                this.api.getCurrentWeatherByCoords(lat, lon),
                this.api.getForecastByCoords(lat, lon)
            ]);

            // Update UI with weather data
            this.ui.updateCurrentWeather(currentWeather);
            this.ui.updateForecast(forecast);
            this.ui.showWeather();
            this.ui.addTransitionEffects();

            this.ui.showSuccessMessage(`Weather loaded for your location`);

        } catch (error) {
            this.ui.showError(error.message);
        } finally {
            this.ui.setButtonsDisabled(false);
        }
    }

    // Load default location (can be expanded to use saved preferences)
    async loadDefaultLocation() {
        // Try to load weather for a default city or user's location
        try {
            // You can change this to any default city
            await this.searchWeatherByCity('London');
        } catch (error) {
            // If default city fails, show welcome message
            this.ui.showError('Welcome! Please search for a city or use your location to get started.');
        }
    }

    // Handle API key validation
    async validateApiKey() {
        if (this.api.apiKey === 'YOUR_API_KEY_HERE' || !this.api.apiKey) {
            this.ui.showError('Please add your OpenWeatherMap API key in js/weather.js');
            return false;
        }
        
        // Test if API key is working
        console.log('Testing API key activation...');
        const isWorking = await this.api.testApiKey();
        
        if (!isWorking) {
            this.ui.showError('API key not activated yet. Please wait 10-60 minutes for activation, then refresh the page.');
            return false;
        }
        
        return true;
    }

    // Initialize with API key check
    static async initialize() {
        const app = new WeatherApp();
        
        // Check if API key is configured and working
        const isValid = await app.validateApiKey();
        if (!isValid) {
            return;
        }

        return app;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    WeatherApp.initialize();
});

// Service worker registration removed to prevent 404 errors
// Uncomment and create sw.js if you want PWA features later
/*
if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
*/