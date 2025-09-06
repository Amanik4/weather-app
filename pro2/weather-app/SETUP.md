# Quick Setup Guide

## 🔑 Getting Your API Key

1. **Visit OpenWeatherMap**: Go to https://openweathermap.org/api
2. **Sign Up**: Create a free account
3. **Get API Key**: 
   - Go to your dashboard
   - Navigate to "API keys" section
   - Copy your default API key

## 🛠️ Configure the App

1. **Open**: `js/weather.js` in a text editor
2. **Find**: Line 4 that says `this.apiKey = 'YOUR_API_KEY_HERE';`
3. **Replace**: `'YOUR_API_KEY_HERE'` with your actual API key
4. **Save** the file

## ✅ Test the App

1. **Open**: `index.html` in your browser
2. **Try**: Search for "London" or any city
3. **Test**: The "Use My Location" button (allow location access)

## 🎯 Sample API Key Configuration

```javascript
// In js/weather.js, line 4:
this.apiKey = 'abcd1234567890abcd1234567890abcd'; // Your actual key here
```

## 🚨 Important Notes

- API keys are **free** but have usage limits
- Keys may take up to **10 minutes** to activate
- Keep your API key **private** (don't share it publicly)
- The app works best with **HTTPS** or **localhost**

## 🔧 Troubleshooting

**If you see "Please add your OpenWeatherMap API key":**
- Check that you replaced the placeholder text
- Ensure there are no extra spaces or quotes
- Refresh the browser after saving

**If searches fail:**
- Wait a few minutes for API key activation
- Check your internet connection
- Try a different city name

## 🌟 Features to Try

1. **City Search**: Try different cities worldwide
2. **Current Location**: Click "Use My Location"
3. **Weather Details**: View humidity, wind speed, pressure
4. **5-Day Forecast**: Scroll down to see upcoming weather
5. **Responsive Design**: Try on mobile/tablet

---

**You're all set! Enjoy your weather app! 🌤️**