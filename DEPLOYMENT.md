# Deploy MySpiritual: Backend (Render) + Frontend (Vercel)

## 1. Backend on Render

### 1.1 Create Web Service

1. Go to [Render Dashboard](https://dashboard.render.com) → **New** → **Web Service**.
2. Connect your GitHub repo (`santhu587/MySpirtual` or your fork).
3. Use these settings:

| Field | Value |
|-------|--------|
| **Name** | `myspiritual-api` (or any name) |
| **Region** | Choose closest to you |
| **Root Directory** | `backend` |
| **Runtime** | Python 3 |
| **Build Command** | `pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate --noinput && python manage.py ensure_admin` |
| **Start Command** | `gunicorn core.wsgi --bind 0.0.0.0:$PORT` |

### 1.2 Add PostgreSQL (Render)

1. In the same project, click **New** → **PostgreSQL** (or add from Render dashboard).
2. After creation, copy the **Internal Database URL** (or **External** if you prefer).
3. In your **Web Service** → **Environment**, add:

| Key | Value |
|-----|--------|
| `DATABASE_URL` | *(paste from PostgreSQL service)* |
| `DJANGO_SECRET_KEY` | *(generate a long random string)* |
| `DEBUG` | `False` |
| `ALLOWED_HOSTS` | `myspiritual-api.onrender.com` *(replace with your Render service URL)* |
| `CORS_ORIGINS` | `https://your-app.vercel.app` *(your Vercel frontend URL; add after deploying frontend)* |
| `RENDER` | `true` |
| `ADMIN_PASSWORD` | *(password for Django admin user `admin`; used by ensure_admin so admin login works)* |

Optional: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` if you use payments.

### 1.3 Deploy and seed

1. Click **Create Web Service**. Wait for the first deploy to finish.
2. **Django admin:** The build runs `ensure_admin`, which creates superuser **username `admin`** with the password from **`ADMIN_PASSWORD`**. Log in at `https://your-service.onrender.com/admin/` with that username and password.
3. Copy your backend URL, e.g. `https://myspiritual-api.onrender.com`.
4. To seed poojas (and optional images), open **Shell** on Render and run:
   ```bash
   python manage.py seed_poojas
   ```
   If Shell is not available, run `seed_poojas` locally with `DATABASE_URL` set to your Render Postgres URL.

---

## 2. Frontend on Vercel

### 2.1 Create project

1. Go to [Vercel](https://vercel.com) → **Add New** → **Project**.
2. Import the same GitHub repo.
3. Use these settings:

| Field | Value |
|-------|--------|
| **Root Directory** | `frontend` |
| **Framework Preset** | Vite |
| **Build Command** | *(leave default: `npm run build`)* |
| **Output Directory** | *(leave default: `dist`)* |

### 2.2 Environment variable

Add one variable (replace with your Render backend URL):

| Key | Value |
|-----|--------|
| `VITE_API_URL` | `https://myspiritual-api.onrender.com` |

No trailing slash. This is used for API and media URLs.

### 2.3 Deploy

Click **Deploy**. After the build, your app will be at `https://your-app.vercel.app`.

---

## 3. Final steps

1. **CORS:** In Render → your Web Service → **Environment**, set:
   - `CORS_ORIGINS` = `https://your-app.vercel.app` (your actual Vercel URL).
2. **Redeploy** the backend once CORS is set so the frontend can call the API.
3. Optionally add a custom domain in Vercel and/or Render.

---

## 4. Media files (pooja images)

On Render, the filesystem is **ephemeral**: uploads and `media/` are lost on redeploy. To keep pooja images in production you can:

- Re-run `python manage.py seed_poojas` after each deploy (if you store images in repo and seed copies them), or  
- Use a **persistent disk** (Render Disks) or **object storage** (e.g. AWS S3, Cloudinary) and configure Django to use it for `MEDIA_ROOT` / file uploads.

For a quick start, seed after deploy and use the seeded images until you add persistent storage.
