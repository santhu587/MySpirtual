#!/usr/bin/env bash
# Run backend with PostgreSQL: start Postgres (Docker) if needed, ensure DB exists, migrate, seed, then start Django and frontend.
set -e
cd "$(dirname "$0")/.."
BACKEND="backend"
FRONTEND="frontend"

# Load backend .env so DB_* are set
if [ -f "$BACKEND/.env" ]; then
  set -a
  source "$BACKEND/.env"
  set +a
fi

# Start PostgreSQL with Docker for development (idempotent)
if command -v docker >/dev/null 2>&1 && [ -f "docker-compose.yml" ]; then
  echo "==> Starting PostgreSQL (Docker)..."
  docker compose up -d postgres
  echo "==> Waiting for PostgreSQL to be ready..."
  for i in $(seq 1 30); do
    if docker compose exec -T postgres pg_isready -U postgres 2>/dev/null; then break; fi
    sleep 1
  done
fi

echo "==> Ensuring PostgreSQL database exists..."
(cd "$BACKEND" && python scripts/ensure_db.py) || {
  echo "PostgreSQL is not running or not reachable."
  echo "Start it with one of:"
  echo "  docker compose up -d"
  echo "  brew services start postgresql@15   # or postgresql"
  echo "  Or use Postgres.app and start the server"
  exit 1
}

echo "==> Running migrations..."
(cd "$BACKEND" && source venv/bin/activate && python manage.py migrate)

echo "==> Seeding poojas..."
(cd "$BACKEND" && source venv/bin/activate && python manage.py seed_poojas 2>/dev/null || true)

echo "==> Starting Django on http://127.0.0.1:8000 ..."
(cd "$BACKEND" && source venv/bin/activate && python manage.py runserver) &
DJANGO_PID=$!

sleep 2
echo "==> Starting Vite frontend on http://127.0.0.1:5173 ..."
(cd "$FRONTEND" && npm run dev) &
VITE_PID=$!

cleanup() {
  kill $DJANGO_PID $VITE_PID 2>/dev/null || true
  exit 0
}
trap cleanup SIGINT SIGTERM

echo ""
echo "Backend:  http://127.0.0.1:8000   (Django)"
echo "Frontend: http://127.0.0.1:5173   (React)"
echo "Admin:    http://127.0.0.1:8000/admin/"
echo "Press Ctrl+C to stop both servers."
wait
