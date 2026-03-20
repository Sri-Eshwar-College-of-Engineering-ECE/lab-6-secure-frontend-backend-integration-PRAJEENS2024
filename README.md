# JWT Auth Demo (React Frontend + Spring Boot Backend)

## Backend (Spring Boot)

1. `cd backend`
2. `mvn clean spring-boot:run`
3. Endpoints:
   - `POST /api/auth/login` body `{ "username": "user", "password": "userpass" }` or admin creds `admin/adminpass`.
   - `GET /api/public` (no auth)
   - `GET /api/user` (requires ROLE_USER)
   - `GET /api/admin` (requires ROLE_ADMIN)

## Frontend (React + Vite)

1. `cd frontend`
2. `npm install`
3. `npm run dev`

Then open `http://localhost:3000`.

## Security points

- Stateless: `SessionCreationPolicy.STATELESS` in Spring Security.
- JWT token is required for protected endpoints via `Authorization: Bearer ...`.
- Role-based access enforced with `@PreAuthorize` (method security) and explicit path rules.
- CORS allows `http://localhost:3000`.
- Passwords stored hashed (`BCryptPasswordEncoder`) in in-memory user store.
