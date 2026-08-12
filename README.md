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

---
*Feel free to open an issue in this repo if you encounter any deployment problems.*
