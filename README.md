# AI Satellite Anomaly Prototype

This repository contains a **FastAPI** backend and a **Vite/React** frontend that visualizes satellite anomaly data for the **Assam Floods 2024** scenario.

## Repository Structure
```
root/
├─ backend/
│  ├─ Dockerfile            # backend.Dockerfile (Docker image for Railway)
│  ├─ main.py
│  └─ ...
├─ frontend/
│  ├─ Dockerfile            # frontend.Dockerfile (Docker image for Vercel)
│  ├─ src/
│  └─ ...
├─ railway.json            # Railway service definition
├─ vercel.json              # Vercel deployment configuration
├─ .env.production          # Production environment variables for Vite
├─ backend_deploy.sh        # Script to deploy backend to Railway
├─ frontend_deploy.sh       # Script to deploy frontend to Vercel
└─ README.md                # This file
```

## Deployment Overview
- **Backend** will be deployed to **Railway** using the Dockerfile `backend.Dockerfile`.
- **Frontend** will be deployed to **Vercel** as a static site. The build will be handled by Vite, and the `VITE_API_URL` environment variable points to the Railway backend URL.
- Both platforms provide **free custom domains**; you can configure them in the respective dashboards after the initial deployment.

## Prerequisites
- Install the **Railway CLI** (`npm i -g railway`).
- Install the **Vercel CLI** (`npm i -g vercel`).
- Have a GitHub account and create a **new repository** (public or private) where this code will be pushed.

## Setup Steps
1. **Create a new GitHub repository** and push this code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git branch -M main
   git push -u origin main
   ```
2. **Configure Railway**:
   - Run `railway init` inside the repo root to link the project.
   - Ensure `railway.json` is present (see below).
   - Deploy with `./backend_deploy.sh` (the script will guide you through login and deployment).
3. **Configure Vercel**:
   - Run `vercel login` and then `vercel` in the repo root.
   - Vercel will detect the `frontend` folder and use `vercel.json` for configuration.
   - Make sure the `VITE_API_URL` environment variable is set in the Vercel dashboard to the Railway service URL (e.g., `https://<project>.railway.app`).
   - Deploy with `./frontend_deploy.sh`.

## Custom Domains (Free)
- After successful deployment, go to the **Railway** project settings → *Domains* and add your custom domain (e.g., `api.example.com`). Follow the DNS instructions; Railway provides a free SSL certificate.
- For **Vercel**, navigate to *Settings* → *Domains* and add your custom domain (e.g., `app.example.com`). Vercel also provisions free SSL.
- Update the `VITE_API_URL` in the Vercel environment variables to match the custom backend domain.

## Verification
- Frontend URL (Vercel) should load the dashboard UI.
- Open the browser’s developer tools → *Network* tab and confirm that API calls are hitting the backend URL you configured.
- Test the health endpoint: `https://<backend-domain>/health` should return `{"status":"ok"}`.
## Authentication System

### Overview
The platform includes a complete authentication system with user registration, login, and Google OAuth integration.

### Getting Started

#### Sign Up
1. Navigate to `/signup` on the frontend (e.g., `http://localhost:5175/signup`)
2. Enter your full name, email, password, and organization (optional)
3. Accept the Terms & Privacy Policy
4. Click "Create Account"
5. You'll be automatically logged in and redirected to the dashboard

#### Login
1. Navigate to `/login` (e.g., `http://localhost:5175/login`)
2. Enter your email and password
3. Click "Sign In"
4. You'll be redirected to the dashboard

#### Account Management
- Click the user menu (top-right of the header) to access:
  - User profile information
  - Settings (future)
  - Logout option

### Authentication Features

✅ **Implemented:**
- User registration with email and password
- Email/password login
- JWT token-based authentication
- Protected routes (dashboard requires login)
- User session persistence
- Logout functionality
- Light/Dark theme toggle
- User menu in header

🔄 **Placeholder (Ready for Integration):**
- Google OAuth login
- Password recovery
- Multi-factor authentication (MFA)

### API Endpoints

#### POST `/api/auth/signup`
Register a new user account.

**Request:**
```json
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123",
  "organization": "NDRF"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": "user_1",
    "full_name": "John Doe",
    "email": "john@example.com",
    "organization": "NDRF"
  }
}
```

#### POST `/api/auth/login`
Login with email and password.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Response:** Same as signup

#### POST `/api/auth/google`
Login with Google OAuth token.

**Request:**
```json
{
  "token": "google_oauth_token_here"
}
```

**Response:** Same as signup

### Testing the Authentication

1. **Sign Up**
   - Visit `/signup`
   - Create a new account
   - Should redirect to dashboard

2. **Login**
   - Visit `/login`
   - Enter credentials
   - Should redirect to dashboard

3. **Logout**
   - Click user menu (top-right)
   - Click "Logout"
   - Should redirect to login page

4. **Protected Routes**
   - Clear browser localStorage
   - Try to navigate to `/`
   - Should redirect to login page

### Security Notes

⚠️ **Development Mode**: The current implementation uses in-memory storage for demo purposes.

**For Production:**
1. Implement proper password hashing (bcrypt)
2. Use a production database (PostgreSQL, MongoDB)
3. Store JWT secret in environment variables
4. Implement token refresh mechanism
5. Add rate limiting for login attempts
6. Enable HTTPS/TLS
7. Implement Google OAuth verification
8. Add password recovery flow
9. Implement multi-factor authentication
10. Add audit logging

See [AUTHENTICATION.md](AUTHENTICATION.md) for detailed security recommendations.

### Project Documentation

- 📖 [AUTHENTICATION.md](AUTHENTICATION.md) - Detailed auth system documentation
- 🎨 [UI_UX_QA_RULES.md](UI_UX_QA_RULES.md) - UI/UX design and QA testing guidelines
- 💼 [BUSINESS_MODEL.md](BUSINESS_MODEL.md) - Business model and revenue strategy
- 🔧 [TECH_STACK.md](TECH_STACK.md) - Technology stack and architecture
---
*Feel free to open an issue in this repo if you encounter any deployment problems.*
