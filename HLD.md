# TeamFinder - HLD

## Overview
TeamFinder is a web app. It has a React frontend, an Express backend and two databases. An LLM is used to read resumes.

## Diagram
```mermaid
flowchart LR
    U["Student browser"] --> F["React frontend (built)"]
    F --> B["Express backend (built)"]
    B --> P["PostgreSQL (built)"]
    B --> M["MongoDB (not built)"]
    B --> L["LLM API (not built)"]
```

## Parts of the system
| Part | What it does | Status |
|---|---|---|
| React frontend | Pages for login, register, hackathon list and hackathon detail | Built |
| Express backend | API, login, validation and the main logic | Built: health, auth and hackathon routes |
| PostgreSQL | Stores users, hackathons, interests, teams and requests | Built: users, hackathons and interests tables, hosted on Neon |
| MongoDB | Stores parsed resumes, LLM output and logs | Not built |
| LLM API | Turns resume text into structured data and writes explanations | Not built |

## How the backend is organised
```
routes -> controllers -> services -> database
```
- Routes: the URL paths.
- Controllers: take the request and send back the response.
- Services: the actual logic and the SQL queries.
- Database part: the connection to Postgres.

I kept them separate so each part does only one job and it is easy to test.

Middleware runs before the controllers. I have a request logger, a JWT auth check, an id validator, a body validator, a not found handler and one central error handler.

## How the frontend is organised
- Pages: one file for each screen (Login, Register, Hackathons, HackathonDetail).
- Components: small reusable pieces (Navbar, HackathonCard, SeekerList, ProtectedRoute).
- API folder: every call to the backend goes through one request function, which adds the token and turns error replies into normal errors.
- Context: the logged in user and the token are kept in one auth provider, so any component can use them.
- Routing: React Router changes the page without a reload. Pages that need a login are wrapped in ProtectedRoute, which sends logged out users to the login page.

## How login works
1. The user registers. The password is hashed with bcrypt and only the hash is saved.
2. The user logs in. The typed password is compared with the saved hash.
3. If it matches, the server sends back a signed JWT with the user id and an expiry time.
4. The frontend saves the token in localStorage and sends it in the Authorization header for protected routes. The auth middleware checks the signature using a secret from .env and then loads the user.
5. When the page is refreshed, the frontend asks /auth/me who the token belongs to. If the token is bad or expired, it is removed and the user is sent to the login page.

## Why I made these choices
- Two databases: things like "which user is looking for which hackathon" are relations, so I use PostgreSQL. Resume data and LLM output can look different every time, so I will use MongoDB for that.
- The LLM only reads and explains. The ranking and scoring is done by my own code, so I can test it and explain it.
- Secrets (database URL and JWT secret) are kept in a .env file which is not pushed to GitHub. The .env.example file shows which values are needed. The frontend has its own .env with only the API address, because anything in it is visible in the browser.
- A resume is parsed only once and the result is saved, so I don't call the LLM again and again.
- Login errors always say "Invalid email or password", so nobody can find out which emails are registered.
- On the hackathon page, "am I looking for a team" is worked out from the seekers list and is not stored as a separate value, so it cannot get out of sync.

## Other things
- Errors: all errors go through one error handler and return the same format.
- Security: passwords are hashed, login uses JWT, and request bodies are validated. There are no refresh tokens yet, so a token works until it expires (1 day). The token is kept in localStorage, which means a cross site scripting bug could read it. An httpOnly cookie would be safer, but it needs more backend changes, so I accepted this trade off for now.
- Config: the app checks the environment variables when it starts.
- Database connection: I use Neon's WebSocket driver to connect to Postgres, because direct Postgres connections kept getting reset on my network. The tables and SQL are the same as with the normal pg library.