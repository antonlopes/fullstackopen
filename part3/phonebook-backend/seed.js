require('dotenv').config()
const mongoose = require('mongoose')
const Person = require('./models/person')

const personsToSeed = [
  { name: 'Arto Hellas', number: '040-123456' },
  { name: 'Ada Lovelace', number: '39-5323523' },
  { name: 'Dan Abramov', number: '12-234345' },
  { name: 'Mary Poppendieck', number: '39-6423122' },
  { name: 'Alan Turing', number: '020-5839214' },
  { name: 'Grace Hopper', number: '202-7461835' },
  { name: 'Linus Torvalds', number: '050-2918476' },
  { name: 'Dennis Ritchie', number: '908-3726154' },
  { name: 'Ken Thompson', number: '415-8362941' },
  { name: 'James Gosling', number: '403-5291738' },
  { name: 'Guido van Rossum', number: '31-6842917' },
  { name: 'Brendan Eich', number: '650-9173642' },
  { name: 'Tim Berners-Lee', number: '44-2638491' },
  { name: 'Margaret Hamilton', number: '617-4827365' },
  { name: 'Barbara Liskov', number: '781-6392854' },
  { name: 'Donald Knuth', number: '408-7153926' },
  { name: 'Robert Martin', number: '312-2946817' },
  { name: 'Martin Fowler', number: '19-8374625' },
  { name: 'Kent Beck', number: '503-6281947' },
  { name: 'John Carmack', number: '214-9573816' }
]

Promise.all(personsToSeed.map((person) => new Person(person).save()))
  .then(() => {
    console.log('All persons saved!')
  })
  .catch((error) => {
    console.log(error)
  })
  .finally(() => {
    mongoose.connection.close()
  })
