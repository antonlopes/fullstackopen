# Full Stack Open — Phonebook

Phonebook application developed as part of the Full Stack Open course.

## Deployment

The application is deployed on Render.

- [Live Application](https://fso-phonebook-deployed.onrender.com)
- [Phonebook API](https://fso-phonebook-deployed.onrender.com/api/persons)

## Local development

1. Install dependencies with `npm ci`.
2. Create a `.env` file based on `.env.example`.
3. Set the `MONGODB_URI` environment variable.
4. Start the server with `npm run dev`.

## Database seeding

Run `npm run seed` to populate the database with initial data.

This command should be run only once on an empty database,
as repeated executions may create duplicate entries.

## Linting

Run `npm run lint` to check code quality.
