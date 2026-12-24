import { useState, useEffect } from 'react'
import weatherService from './services/weather'

const Weather = ({ capital, latitude, longitude }) => {
  const [weatherData, setWeatherData] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
    weatherService
      .getWeather(latitude, longitude)
      .then((weather) => {
        setWeatherData(weather)
      })
      .catch((error) => {
        console.error('Error fetching weather:', error)
        setErrorMessage(error.message)
      })
  }, [latitude, longitude])

  if (errorMessage) {
    return <p>{errorMessage}</p>
  }

  if (!weatherData) {
    return <p>Loading weather data...</p>
  }

  return (
    <>
      <h2>Weather in {capital}</h2>
      <p>Temperature {weatherData.main.temp} Celsius</p>
      <img
        src={`https://openweathermap.org/payload/api/media/file/${weatherData.weather[0].icon}@2x.png`}
        alt={weatherData.weather[0].description}
      />
      <p>Wind {weatherData.wind.speed} m/s</p>
    </>
  )
}

export default Weather
