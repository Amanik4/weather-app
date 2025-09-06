// weather.js - Handles all weather API calls

class WeatherAPI {
    constructor() {
        this.apiKey = 'Your OpenWeatherMap API key'; // Your OpenWeatherMap API key
        this.baseURL = 'https://api.openweathermap.org/data/2.5';
        this.iconURL = 'https://openweathermap.org/img/wn';
    }

    // Get current weather by city name
    async getCurrentWeather(city) {
        try {
            const url = `${this.baseURL}/weather?q=${city}&appid=${this.apiKey}&units=metric`;
            console.log('Fetching weather from:', url.replace(this.apiKey, 'API_KEY_HIDDEN'));
            
            const response = await fetch(url);
            
            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('API key is invalid or not activated yet. Please wait 10-60 minutes for activation, or check your API key at https://home.openweathermap.org/api_keys');
                } else if (response.status === 404) {
                    throw new Error(`City '${city}' not found. Please check the spelling and try again.`);
                } else {
                    throw new Error(`Weather data not found for ${city} (Status: ${response.status})`);
                }
            }
            
            const data = await response.json();
            return this.formatCurrentWeatherData(data);
        } catch (error) {
            throw new Error(`Failed to fetch weather data: ${error.message}`);
        }
    }

    // Get current weather by coordinates
    async getCurrentWeatherByCoords(lat, lon) {
        try {
            const response = await fetch(
                `${this.baseURL}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
            );
            
            if (!response.ok) {
                throw new Error('Weather data not found for your location');
            }
            
            const data = await response.json();
            return this.formatCurrentWeatherData(data);
        } catch (error) {
            throw new Error(`Failed to fetch weather data: ${error.message}`);
        }
    }

    // Get 5-day forecast
    async getForecast(city) {
        try {
            const url = `${this.baseURL}/forecast?q=${city}&appid=${this.apiKey}&units=metric`;
            console.log('Fetching forecast from:', url.replace(this.apiKey, 'API_KEY_HIDDEN'));
            
            const response = await fetch(url);
            
            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('API key is invalid or not activated yet. Please wait 10-60 minutes for activation.');
                } else if (response.status === 404) {
                    throw new Error(`City '${city}' not found for forecast data.`);
                } else {
                    throw new Error(`Forecast data not found for ${city} (Status: ${response.status})`);
                }
            }
            
            const data = await response.json();
            return this.formatForecastData(data);
        } catch (error) {
            throw new Error(`Failed to fetch forecast data: ${error.message}`);
        }
    }

    // Get 5-day forecast by coordinates
    async getForecastByCoords(lat, lon) {
        try {
            const response = await fetch(
                `${this.baseURL}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
            );
            
            if (!response.ok) {
                throw new Error('Forecast data not found for your location');
            }
            
            const data = await response.json();
            return this.formatForecastData(data);
        } catch (error) {
            throw new Error(`Failed to fetch forecast data: ${error.message}`);
        }
    }

    // Format current weather data
    formatCurrentWeatherData(data) {
        return {
            city: data.name,
            country: data.sys.country,
            temperature: Math.round(data.main.temp),
            feelsLike: Math.round(data.main.feels_like),
            description: data.weather[0].description,
            icon: data.weather[0].icon,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
            visibility: Math.round(data.visibility / 1000), // Convert m to km
            iconUrl: `${this.iconURL}/${data.weather[0].icon}@2x.png`
        };
    }

    // Format forecast data
    formatForecastData(data) {
        const dailyForecasts = {};
        
        // Group forecasts by date
        data.list.forEach(item => {
            const date = new Date(item.dt * 1000).toDateString();
            
            if (!dailyForecasts[date]) {
                dailyForecasts[date] = {
                    date: date,
                    temps: [],
                    descriptions: [],
                    icons: [],
                    humidity: [],
                    pressure: []
                };
            }
            
            dailyForecasts[date].temps.push(item.main.temp);
            dailyForecasts[date].descriptions.push(item.weather[0].description);
            dailyForecasts[date].icons.push(item.weather[0].icon);
            dailyForecasts[date].humidity.push(item.main.humidity);
            dailyForecasts[date].pressure.push(item.main.pressure);
        });

        // Format daily forecasts
        return Object.values(dailyForecasts).slice(0, 5).map(day => {
            const maxTemp = Math.round(Math.max(...day.temps));
            const minTemp = Math.round(Math.min(...day.temps));
            const mostCommonIcon = this.getMostFrequent(day.icons);
            const mostCommonDesc = this.getMostFrequent(day.descriptions);

            return {
                date: day.date,
                maxTemp,
                minTemp,
                description: mostCommonDesc,
                icon: mostCommonIcon,
                iconUrl: `${this.iconURL}/${mostCommonIcon}@2x.png`,
                humidity: Math.round(day.humidity.reduce((a, b) => a + b) / day.humidity.length),
                pressure: Math.round(day.pressure.reduce((a, b) => a + b) / day.pressure.length)
            };
        });
    }

    // Helper function to get most frequent item in array
    getMostFrequent(arr) {
        const frequency = {};
        let maxCount = 0;
        let mostFrequent = arr[0];

        arr.forEach(item => {
            frequency[item] = (frequency[item] || 0) + 1;
            if (frequency[item] > maxCount) {
                maxCount = frequency[item];
                mostFrequent = item;
            }
        });

        return mostFrequent;
    }

    // Test API key functionality
    async testApiKey() {
        try {
            const testUrl = `${this.baseURL}/weather?q=London&appid=${this.apiKey}&units=metric`;
            console.log('Testing API key...');
            
            const response = await fetch(testUrl);
            
            if (response.ok) {
                console.log('✅ API key is working!');
                return true;
            } else if (response.status === 401) {
                console.log('❌ API key is not activated yet or invalid');
                return false;
            } else {
                console.log(`⚠️ API responded with status: ${response.status}`);
                return false;
            }
        } catch (error) {
            console.log('❌ API test failed:', error.message);
            return false;
        }
    }

    // Get user's current location
    async getCurrentLocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation is not supported by this browser'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                position => {
                    resolve({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude
                    });
                },
                error => {
                    let errorMessage;
                    switch (error.code) {
                        case error.PERMISSION_DENIED:
                            errorMessage = 'Location access denied by user';
                            break;
                        case error.POSITION_UNAVAILABLE:
                            errorMessage = 'Location information unavailable';
                            break;
                        case error.TIMEOUT:
                            errorMessage = 'Location request timeout';
                            break;
                        default:
                            errorMessage = 'Unknown location error';
                    }
                    reject(new Error(errorMessage));
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 600000 // 10 minutes
                }
            );
        });
    }
}

// Export the class (if using modules) or make it globally available
const weatherAPI = new WeatherAPI();