# MySpiritual – Pandit Booking Platform MVP

Production-ready MVP for booking pandits and poojas (similar to BookMyPooja).

## Tech Stack

- **Backend:** Django 4+, Django Rest Framework, PostgreSQL, JWT (SimpleJWT), Razorpay (backend verification)
- **Frontend:** React (Vite), Tailwind CSS

## Quick Start

### 1. Development with PostgreSQL (recommended)

**Start PostgreSQL** (pick one):

- **Docker:** `docker compose up -d` (from project root). Uses `docker-compose.yml` (port 5432, user/pass: postgres/postgres, DB: pandit_booking).
- **Homebrew (macOS):** `brew install postgresql@15 && brew services start postgresql@15`
- **Postgres.app:** Install from [postgresapp.com](https://postgresapp.com) and start the server.

**Then run the app:**

```bash
# From project root
./scripts/run-with-postgres.sh
```

This script creates the database if needed, runs migrations, seeds 10 poojas, then starts Django (port 8000) and the Vite frontend (port 5173). Press Ctrl+C to stop both.

**Or run manually:**

```bash
cd backend
cp .env.example .env   # edit if your DB user/password differ
source venv/bin/activate
python scripts/ensure_db.py   # create DB if missing
python manage.py migrate
python manage.py seed_poojas
python manage.py createsuperuser   # optional, for Django admin
python manage.py runserver
```

In another terminal:

```bash
cd frontend && npm install && npm run dev
```

- **Backend:** http://localhost:8000  
- **Frontend:** http://localhost:5173  
- **Django Admin:** http://localhost:8000/admin/

### 2. Backend setup (first time)

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env       # set DB_* for PostgreSQL
```

Default `.env` uses PostgreSQL with `DB_NAME=pandit_booking`, `DB_USER=postgres`, `DB_PASSWORD=postgres`, `DB_HOST=localhost`, `DB_PORT=5432`. The script `backend/scripts/ensure_db.py` creates the database if it does not exist.

## Features

- **Poojas:** List and detail with images and descriptions (10 seeded rituals).
- **Booking flow:** Select pooja → fill form → (payment not wired in UI yet) → My Bookings.
- **Admin:** Django admin for pandit approval, booking status, payment; React Admin page for a quick dashboard.
- **Auth & payments:** Backend APIs ready (JWT login/register, Razorpay create-order + verify); frontend login/payment not integrated as per scope.

## Project Structure

```
backend/
  core/           # Settings, URLs
  users/          # Custom User, register, JWT login
  pandits/        # Pandit model, public register, admin approve
  poojas/         # Pooja model, CRUD, seed
  bookings/       # Booking model, user/admin views
  payments/       # Razorpay create-order, verify
frontend/
  src/
    pages/        # Home, PoojaDetail, Booking, MyBookings, Admin
    components/   # Navbar, Footer, PoojaCard, BookingForm, PanditCard
    services/api.js
    context/AuthContext.jsx
```

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `POST /api/auth/register/` | Register |
| `POST /api/auth/login/` | JWT login |
| `GET /api/poojas/` | List poojas (public) |
| `GET /api/poojas/:id/` | Pooja detail |
| `GET /api/pandits/` | List verified pandits |
| `GET/POST /api/bookings/` | User bookings (auth) |
| `POST /api/payments/create-order/` | Create Razorpay order (auth) |
| `POST /api/payments/verify/` | Verify payment (auth) |

## Security

- Use environment variables for `DJANGO_SECRET_KEY`, DB credentials, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`.
- CORS is configured in `core/settings.py`.
- Payment verification is done only on the backend; never trust frontend for payment success.
