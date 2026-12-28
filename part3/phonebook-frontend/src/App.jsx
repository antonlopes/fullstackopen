import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import personService from './services/persons'
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [nameFilter, setNameFilter] = useState('')
  const [notification, setNotification] = useState(null)

  const showNotification = (message, type) => {
    setNotification({ message, type })

    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  useEffect(() => {
    personService
      .getAll()
      .then((initialPersons) => {
        setPersons(initialPersons)
      })
      .catch(() => {
        showNotification('Failed to load contacts.', 'error')
      })
  }, [])

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handlePersonSubmit = (event) => {
    event.preventDefault()

    if (!newName.trim() || !newNumber.trim()) {
      showNotification('Name and number are required', 'error')
      return
    }

    const existingPerson = persons.find(
      (person) => person.name.toLowerCase() === newName.trim().toLowerCase()
    )

    if (existingPerson) {
      if (
        window.confirm(
          `${newName.trim()} is already added to the phonebook, replace the old number with a new one?`
        )
      ) {
        const changedPerson = {
          ...existingPerson,
          number: newNumber.trim()
        }

        personService
          .update(existingPerson.id, changedPerson)
          .then((returnedPerson) => {
            setPersons(
              persons.map((person) =>
                person.id === existingPerson.id ? returnedPerson : person
              )
            )
            setNewName('')
            setNewNumber('')
            showNotification(
              `Phone number of ${returnedPerson.name} updated successfully`,
              'success'
            )
          })
          .catch((error) => {
            if (error.response && error.response.status === 404) {
              showNotification(
                `Information of ${existingPerson.name} has already been removed from server`,
                'error'
              )

              setPersons(
                persons.filter((person) => person.id !== existingPerson.id)
              )
            } else if (error.response && error.response.status === 400) {
              showNotification(error.response.data.error, 'error')
            } else {
              showNotification(
                `Failed to update the phone number of ${existingPerson.name}`,
                'error'
              )
            }
          })
      }

      return
    }

    const personObject = {
      name: newName.trim(),
      number: newNumber.trim()
    }

    personService
      .create(personObject)
      .then((returnedPerson) => {
        setPersons(persons.concat(returnedPerson))
        setNewName('')
        setNewNumber('')
        showNotification(`Added ${returnedPerson.name}`, 'success')
      })
      .catch((error) => {
        if (error.response && error.response.status === 400) {
          showNotification(error.response.data.error, 'error')
        } else {
          showNotification('Failed to add the contact', 'error')
        }
      })
  }

  const handleDeletePerson = (id) => {
    const person = persons.find((person) => person.id === id)

    if (window.confirm(`Delete ${person.name}?`)) {
      personService
        .remove(id)
        .then(() => {
          setPersons(persons.filter((person) => person.id !== id))
          showNotification(`Deleted ${person.name}`, 'success')
        })
        .catch(() => {
          showNotification('Could not delete the person', 'error')
        })
    }
  }

  const handleNameFilterChange = (event) => {
    setNameFilter(event.target.value)
  }

  const searchTerm = nameFilter.trim().toLowerCase()

  const personsToShow = searchTerm
    ? persons.filter((person) => person.name.toLowerCase().includes(searchTerm))
    : persons

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification notification={notification} />
      <Filter nameFilter={nameFilter} onChange={handleNameFilterChange} />
      <h3>Add a new</h3>
      <PersonForm
        onSubmit={handlePersonSubmit}
        newName={newName}
        newNumber={newNumber}
        onNameChange={handleNameChange}
        onNumberChange={handleNumberChange}
      />
      <h3>Numbers</h3>
      <Persons persons={personsToShow} onDelete={handleDeletePerson} />
    </div>
  )
}

export default App
