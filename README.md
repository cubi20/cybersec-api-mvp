# CyberSec API (MVP)

A REST API that simulates the incident and alert backend of a small SOC. Built for the Web Architecture course at Universidad de Palermo, with a focus on applying OWASP API Security basics.

## Features

- Incident CRUD with severity filter and pagination
- Alerts feed
- Registration and login with bcrypt password hashing and JWT
- Input validation with Zod
- Security headers with Helmet and rate limiting with express-rate-limit
- Interactive OpenAPI docs at /docs

## Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | /health | No | Service status |
| POST | /auth/register | No | Create a user |
| POST | /auth/login | No | Get a JWT |
| GET | /incidents | No | List incidents (filter by severity, paginated) |
| GET | /incidents/:id | No | Get one incident |
| POST | /incidents | Bearer | Create an incident |
| PATCH | /incidents/:id | Bearer | Update an incident |
| DELETE | /incidents/:id | Bearer | Delete an incident |
| GET | /alerts | No | List alerts |
| POST | /alerts | Bearer | Create an alert |

## Run locally

Requires Node.js 20 or later.

~~~bash
git clone https://github.com/cubi20/cybersec-api-mvp.git
cd cybersec-api-mvp
npm install
cp .env.example .env   # set a long random JWT_SECRET
npm run dev
~~~

The API listens on http://localhost:3000 and the docs on http://localhost:3000/docs.

## Known limitations

This is an MVP. These gaps are deliberate next steps, listed here on purpose:

- Data lives in memory and is lost on restart.
- Read endpoints are public. A real incident API should require authentication for every route.
- There are no roles yet: any authenticated user can edit or delete any incident.
- The JWT secret falls back to a development value if JWT_SECRET is missing. Production should refuse to start instead.
- pageSize has no upper limit.

## Next steps

- Require auth on all routes and add roles (analyst, lead, admin)
- Persist to PostgreSQL or MongoDB
- Add tests and a GitHub Actions workflow

## Stack

Node.js, Express, JWT, bcrypt, Zod, Helmet, express-rate-limit, Swagger UI.
