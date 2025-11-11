# Deployment-ready starter stack

This repository contains a minimal full-stack application wired for containerised deployments. It includes:

- **Backend** – Express + MongoDB API (`/backend`)
- **Frontend** – React (Vite) single-page app (`/frontend`)
- **MongoDB** – Stateful database container managed by Docker Compose
- **Tooling** – Scripts for building images, running migrations, and seeding data

Running `docker compose up` builds the images, provisions MongoDB, runs the API, and serves the frontend with local settings that mirror production defaults.

## Project structure

```text
backend/           # Express API and MongoDB data scripts
frontend/          # React (Vite) frontend
scripts/           # Helper scripts for Docker workflows
Dockerfile         # (per service) image definitions
docker-compose.yml # Multi-service orchestration
README.md          # You're here
```

## Prerequisites

- Docker Engine 24+
- Docker Compose v2 plugin
- (Optional) Node.js 18+ for local development outside Docker

## Environment configuration

Each service ships with an `.env.example` file:

- `backend/.env.example`
  - `PORT` – API port (defaults to `4000`)
  - `MONGO_URI` – MongoDB connection string (defaults to the Compose service `mongo`)
- `frontend/.env.example`
  - `VITE_API_BASE_URL` – Base URL for the backend API exposed to the browser

For local development:

1. Copy the example files to real environment files if you need to override defaults.
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```
2. Adjust values as needed—for example, update `VITE_API_BASE_URL` when exposing the backend through a different hostname or TLS terminator.

Sensitive values (database credentials, API keys, etc.) **should not** be committed to source control. In production, inject them using a secrets manager (e.g., Fly.io secrets, AWS Secrets Manager, Doppler, 1Password Connect) or container orchestrator-specific secret mounts. The backend reads environment variables at process start, so restart the service after rotating secrets.

## Local development with Docker Compose

```bash
docker compose up --build
```

This command:

1. Builds the backend and frontend images (see `scripts/build-images.sh` for the explicit build steps).
2. Starts MongoDB with a persistent volume (`mongo-data`).
3. Serves the backend on [http://localhost:4000](http://localhost:4000).
4. Serves the frontend on [http://localhost:5173](http://localhost:5173).

Hit `Ctrl+C` to stop all services. Add `-d` to run in detached mode.

### Database migrations and seed data

The backend includes minimal migration and seed scripts powered by Mongoose. Use the helper scripts to run them inside containers:

```bash
# Ensure images are built first
./scripts/build-images.sh

# Apply migrations (ensures indexes)
./scripts/run-migrations.sh

# Seed sample catalog data
./scripts/run-seed.sh
```

These scripts wrap `docker compose run --rm backend npm run <task>` so they execute against the same image used in production.

### Verifying the stack

- Backend health: `curl http://localhost:4000/health`
- Seeded data: `curl http://localhost:4000/api/items`
- Frontend UI: load [http://localhost:5173](http://localhost:5173) and use the *Refresh* button to confirm communication with the API.

## Production deployment options

Both services are designed to ship as OCI-compliant images. You can leverage the provided Dockerfiles to deploy on several platforms:

### Fly.io

1. Install the Fly CLI and authenticate: `fly auth login`.
2. Create apps for the backend and frontend (or a single app using multi-process groups).
3. Use `fly launch --copy-config` within `backend/` or `frontend/` to generate `fly.toml` files.
4. Set secrets (e.g., `fly secrets set MONGO_URI=...`).
5. Deploy with `fly deploy --remote-only`.

MongoDB can run as a managed add-on (e.g., [MongoDB Atlas](https://www.mongodb.com/atlas)) or inside Fly volumes if you accept the operational trade-offs. Update `MONGO_URI` accordingly.

### AWS (ECS + ECR)

1. Build and tag images:
   ```bash
   docker build -t <ACCOUNT_ID>.dkr.ecr.<REGION>.amazonaws.com/backend:latest ./backend
   docker build -t <ACCOUNT_ID>.dkr.ecr.<REGION>.amazonaws.com/frontend:latest ./frontend
   ```
2. Push to Amazon ECR (`aws ecr get-login-password | docker login ...`).
3. Create ECS task definitions referencing the pushed images and inject environment variables via ECS parameters or AWS Secrets Manager.
4. Use AWS Fargate or EC2-backed ECS services to run containers behind an Application Load Balancer (ALB).
5. Provision MongoDB through a managed service (MongoDB Atlas) or run your own replicaset on EC2/EKS.

### General guidance

- Externalise secrets: rely on platform-specific secret stores rather than baking secrets into images.
- Use the same Dockerfiles for staging and production to ensure parity.
- Configure HTTPS/TLS at an ingress layer (Fly proxy, AWS ALB, Cloudflare, etc.) and update `VITE_API_BASE_URL` to match the public backend URL during builds.
- Update `docker-compose.yml` overrides or environment files for production-specific scaling, logging, and monitoring.

## Continuous improvement ideas

- Add CI pipelines to lint, test, and build images automatically.
- Expand migration tooling (e.g., use [migrate-mongo](https://github.com/seppevs/migrate-mongo)) for real-world schemas.
- Integrate a secrets manager SDK for runtime auto-refresh if platform permits.
- Add health/ready probes and structured logging for production observability.

## License

MIT (or replace with your organisation's licence policy).
