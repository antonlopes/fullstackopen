import axios from 'axios'

const baseUrl = 'https://api.openweathermap.org/data/2.5/weather'
const apiKey = import.meta.env.VITE_WEATHER_API_KEY

const getWeather = (latitude, longitude) => {
  if (!apiKey) {
    return Promise.reject(new Error('Weather API key is missing'))
  }

  const request = axios.get(baseUrl, {
    params: {
      lat: latitude,
      lon: longitude,
      units: 'metric',
      appid: apiKey
    }
  })
  return request.then((response) => response.data)
}

export default { getWeather }
