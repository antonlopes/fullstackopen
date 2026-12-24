import { useEffect, useState } from 'react'
import Weather from './Weather'
import CountryDetails from './CountryDetails'
import countryService from './services/countries'

const App = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [countries, setCountries] = useState(null)
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
    countryService
      .getAll()
      .then((initialCountries) => {
        setCountries(initialCountries)
      })
      .catch((error) => {
        console.error('Error fetching countries:', error)
        setErrorMessage('Unable to fetch countries')
      })
  }, [])

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value)
    setSelectedCountry(null)
  }

  if (errorMessage) {
    return <p>{errorMessage}</p>
  }

  if (!countries) {
    return <p>Loading countries...</p>
  }

  const normalizedSearchTerm = searchTerm.trim().toLowerCase()

  const matchingCountries = normalizedSearchTerm
    ? countries.filter((country) =>
        country.name.common.toLowerCase().includes(normalizedSearchTerm)
      )
    : []

  const countriesToShow = selectedCountry
    ? [selectedCountry]
    : matchingCountries

  const countryToShow = countriesToShow.length === 1 ? countriesToShow[0] : null

  return (
    <>
      find countries <input value={searchTerm} onChange={handleSearchChange} />
      {normalizedSearchTerm && countriesToShow.length === 0 && (
        <p>No matching countries</p>
      )}
      {countriesToShow.length > 10 && (
        <p>Too many matches, specify another filter</p>
      )}
      {countriesToShow.length > 1 && countriesToShow.length <= 10 && (
        <ul>
          {countriesToShow.map((country) => (
            <li key={country.cca3}>
              {country.name.common}
              <button onClick={() => setSelectedCountry(country)}>show</button>
            </li>
          ))}
        </ul>
      )}
      {countryToShow && (
        <>
          <CountryDetails country={countryToShow} />
          {countryToShow.capital?.[0] &&
            countryToShow.capitalInfo?.latlng?.length === 2 && (
              <Weather
                key={countryToShow.cca3}
                capital={countryToShow.capital[0]}
                latitude={countryToShow.capitalInfo.latlng[0]}
                longitude={countryToShow.capitalInfo.latlng[1]}
              />
            )}
        </>
      )}
    </>
  )
}

export default App
