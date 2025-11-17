import React, { useState, useEffect } from 'react';

function App() {
  const [city, setCity] = useState('London');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchInput, setSearchInput] = useState('');

  const API_KEY = 'demo'; // Note: Use a real API key from OpenWeatherMap

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulated weather data for demo purposes
      // In production, use: https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric
      
      // Mock current weather
      const mockWeather = {
        name: cityName,
        sys: { country: 'GB' },
        main: {
          temp: Math.floor(Math.random() * 30) + 5,
          feels_like: Math.floor(Math.random() * 30) + 5,
          humidity: Math.floor(Math.random() * 40) + 40,
          pressure: Math.floor(Math.random() * 50) + 1000
        },
        weather: [{
          main: ['Clear', 'Clouds', 'Rain', 'Snow'][Math.floor(Math.random() * 4)],
          description: 'partly cloudy',
          icon: '02d'
        }],
        wind: {
          speed: (Math.random() * 10 + 2).toFixed(1)
        },
        visibility: 10000
      };

      // Mock 5-day forecast
      const mockForecast = Array.from({ length: 5 }, (_, i) => ({
        dt: Date.now() / 1000 + (i + 1) * 86400,
        main: {
          temp_max: Math.floor(Math.random() * 25) + 10,
          temp_min: Math.floor(Math.random() * 15) + 5
        },
        weather: [{
          main: ['Clear', 'Clouds', 'Rain', 'Snow'][Math.floor(Math.random() * 4)],
          icon: '02d'
        }]
      }));

      setWeather(mockWeather);
      setForecast(mockForecast);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      fetchWeather(searchInput);
      setCity(searchInput);
    }
  };

  const getWeatherIcon = (main) => {
    const icons = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Snow: '❄️',
      Thunderstorm: '⛈️',
      Drizzle: '🌦️',
      Mist: '🌫️'
    };
    return icons[main] || '🌤️';
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div style={styles.container}>
      <div style={styles.dashboard}>
        <h1 style={styles.title}>🌤️ Weather Dashboard</h1>
        
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Enter city name..."
            style={styles.searchInput}
          />
          <button type="submit" style={styles.searchButton}>Search</button>
        </form>

        {loading && <div style={styles.loading}>Loading weather data...</div>}
        {error && <div style={styles.error}>{error}</div>}

        {weather && !loading && (
          <>
            <div style={styles.currentWeather}>
              <div style={styles.cityName}>
                {weather.name}, {weather.sys.country}
              </div>
              <div style={styles.weatherIcon}>
                {getWeatherIcon(weather.weather[0].main)}
              </div>
              <div style={styles.temperature}>
                {Math.round(weather.main.temp)}°C
              </div>
              <div style={styles.description}>
                {weather.weather[0].main} - {weather.weather[0].description}
              </div>
              <div style={styles.feelsLike}>
                Feels like {Math.round(weather.main.feels_like)}°C
              </div>
            </div>

            <div style={styles.weatherDetails}>
              <div style={styles.detailCard}>
                <div style={styles.detailIcon}>💨</div>
                <div style={styles.detailLabel}>Wind Speed</div>
                <div style={styles.detailValue}>{weather.wind.speed} m/s</div>
              </div>
              <div style={styles.detailCard}>
                <div style={styles.detailIcon}>💧</div>
                <div style={styles.detailLabel}>Humidity</div>
                <div style={styles.detailValue}>{weather.main.humidity}%</div>
              </div>
              <div style={styles.detailCard}>
                <div style={styles.detailIcon}>🌡️</div>
                <div style={styles.detailLabel}>Pressure</div>
                <div style={styles.detailValue}>{weather.main.pressure} hPa</div>
              </div>
              <div style={styles.detailCard}>
                <div style={styles.detailIcon}>👁️</div>
                <div style={styles.detailLabel}>Visibility</div>
                <div style={styles.detailValue}>{(weather.visibility / 1000).toFixed(1)} km</div>
              </div>
            </div>

            <div style={styles.forecastSection}>
              <h2 style={styles.forecastTitle}>5-Day Forecast</h2>
              <div style={styles.forecastGrid}>
                {forecast.map((day, index) => (
                  <div key={index} style={styles.forecastCard}>
                    <div style={styles.forecastDate}>{formatDate(day.dt)}</div>
                    <div style={styles.forecastIcon}>{getWeatherIcon(day.weather[0].main)}</div>
                    <div style={styles.forecastTemp}>
                      <span style={styles.tempMax}>{Math.round(day.main.temp_max)}°</span>
                      <span style={styles.tempMin}>{Math.round(day.main.temp_min)}°</span>
                    </div>
                    <div style={styles.forecastCondition}>{day.weather[0].main}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  dashboard: {
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
  },
  title: {
    textAlign: 'center',
    color: '#333',
    fontSize: '2.5rem',
    marginBottom: '30px',
    fontWeight: '700'
  },
  searchForm: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    justifyContent: 'center'
  },
  searchInput: {
    padding: '12px 20px',
    fontSize: '16px',
    border: '2px solid #ddd',
    borderRadius: '10px',
    width: '300px',
    outline: 'none',
    transition: 'border-color 0.3s'
  },
  searchButton: {
    padding: '12px 30px',
    fontSize: '16px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background-color 0.3s'
  },
  loading: {
    textAlign: 'center',
    fontSize: '18px',
    color: '#666',
    padding: '40px'
  },
  error: {
    textAlign: 'center',
    fontSize: '16px',
    color: '#e74c3c',
    padding: '20px',
    backgroundColor: '#ffe6e6',
    borderRadius: '10px',
    marginBottom: '20px'
  },
  currentWeather: {
    textAlign: 'center',
    padding: '30px',
    backgroundColor: '#f8f9fa',
    borderRadius: '15px',
    marginBottom: '30px'
  },
  cityName: {
    fontSize: '2rem',
    fontWeight: '600',
    color: '#333',
    marginBottom: '20px'
  },
  weatherIcon: {
    fontSize: '5rem',
    marginBottom: '10px'
  },
  temperature: {
    fontSize: '4rem',
    fontWeight: '700',
    color: '#667eea',
    marginBottom: '10px'
  },
  description: {
    fontSize: '1.3rem',
    color: '#666',
    textTransform: 'capitalize',
    marginBottom: '5px'
  },
  feelsLike: {
    fontSize: '1rem',
    color: '#999'
  },
  weatherDetails: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '30px'
  },
  detailCard: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
  },
  detailIcon: {
    fontSize: '2.5rem',
    marginBottom: '10px'
  },
  detailLabel: {
    fontSize: '0.9rem',
    color: '#999',
    marginBottom: '5px'
  },
  detailValue: {
    fontSize: '1.3rem',
    fontWeight: '600',
    color: '#333'
  },
  forecastSection: {
    marginTop: '30px'
  },
  forecastTitle: {
    fontSize: '1.8rem',
    fontWeight: '600',
    color: '#333',
    marginBottom: '20px',
    textAlign: 'center'
  },
  forecastGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '15px'
  },
  forecastCard: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s'
  },
  forecastDate: {
    fontSize: '0.9rem',
    color: '#666',
    marginBottom: '10px',
    fontWeight: '500'
  },
  forecastIcon: {
    fontSize: '2.5rem',
    marginBottom: '10px'
  },
  forecastTemp: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '8px'
  },
  tempMax: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#333'
  },
  tempMin: {
    fontSize: '1.2rem',
    color: '#999'
  },
  forecastCondition: {
    fontSize: '0.85rem',
    color: '#666'
  }
};

export default App;