# WeatherNow - Modern Weather App

A beautiful, responsive weather application that provides real-time weather data and 5-day forecasts using the OpenWeatherMap API.

## 🌟 Features

- **Real-time Weather Data**: Get current weather conditions for any city
- **5-Day Forecast**: View detailed weather predictions
- **Location Support**: Use your current location for instant weather updates
- **Responsive Design**: Beautiful UI that works on all devices
- **Glass Morphism Design**: Modern, elegant interface with smooth animations
- **Weather Details**: Comprehensive information including humidity, wind speed, pressure, and visibility

## 🚀 Live Demo

Open `index.html` in your browser to see the app in action!

## 📋 Prerequisites

Before you begin, ensure you have:

1. A modern web browser (Chrome, Firefox, Safari, Edge)
2. An API key from [OpenWeatherMap](https://openweathermap.org/api)

## 🛠️ Installation & Setup

1. **Clone or Download** this repository
2. **Get API Key**:
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Navigate to your dashboard and copy your API key
3. **Configure API Key**:
   - Open `js/weather.js`
   - Replace `'YOUR_API_KEY_HERE'` with your actual API key:
   ```javascript
   this.apiKey = 'your_actual_api_key_here';
   ```
4. **Run the App**:
   - Open `index.html` in your web browser
   - Or use a local server for better performance

## 📁 Project Structure

```
weather-app/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles and animations
├── js/
│   ├── app.js          # Main application controller
│   ├── weather.js      # Weather API handling
│   └── ui.js           # UI management and updates
├── images/
│   └── icons/          # Custom weather icons (optional)
├── README.md           # Project documentation
└── .gitignore         # Git ignore file
```

## 🎨 Design Features

- **Modern Gradient Background**: Beautiful purple-blue gradient
- **Glass Morphism Cards**: Translucent cards with backdrop blur
- **Smooth Animations**: Floating icons and hover effects
- **Typography**: Clean Poppins font from Google Fonts
- **Responsive Grid**: Adaptive layout for all screen sizes
- **Interactive Elements**: Hover effects and button animations

## 🌐 API Integration

The app uses the OpenWeatherMap API for:
- Current weather conditions
- 5-day weather forecasts
- Weather icons
- Geolocation-based weather

## 📱 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `css/styles.css`:
```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --accent-color: #ff6b6b;
    --text-primary: #ffffff;
}
```

### Adding New Features
- **Weather Alerts**: Extend the API calls to include weather warnings
- **Multiple Locations**: Save favorite cities
- **Weather Maps**: Integrate weather radar
- **Themes**: Add dark/light mode toggle

## 🚨 Troubleshooting

### Common Issues

1. **API Key Error**:
   - Ensure your API key is correctly placed in `js/weather.js`
   - Verify your API key is active on OpenWeatherMap

2. **Location Access Denied**:
   - Enable location permissions in your browser
   - Use HTTPS for geolocation features

3. **CORS Errors**:
   - Run the app through a local server instead of opening the file directly
   - Use Live Server extension in VS Code

### Getting Help

If you encounter issues:
1. Check the browser console for error messages
2. Verify your API key is correct and active
3. Ensure you have an internet connection
4. Try testing with a simple city name like "London"

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🙏 Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from OpenWeatherMap API
- Fonts from [Google Fonts](https://fonts.google.com/)
- Inspiration from modern weather app designs

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

**Enjoy using WeatherNow! 🌤️**