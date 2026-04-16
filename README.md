# AI Prompts Library

A full-stack web application to manage AI Image Generation Prompts. Built as part of a front-end developer intern assessment.

## Architectural Decisions

1. **Frontend (Angular)**:
   - Used Angular 14+ with standalone components for a clean, modular structure.
   - Employed Reactive Forms for the 'Add Prompt' functionality, complete with robust built-in validation.
   - Built a custom `PromptService` for clean HTTP communication with the backend.
   - Selected modern, clean CSS styling with a focus on readability and smooth UX (e.g., hover effects, badges).

2. **Backend (Python + Django)**:
   - Implemented standard Django views (yielding `JsonResponse`) to fulfill the constraint of not using Django REST Framework (DRF).
   - Structured the app cleanly with a dedicated `prompts` module that keeps models, views, and urls isolated.
   - Enforced database schema constraints via Django Models matching the required specification.

3. **Database (PostgreSQL)**:
   - A solid, scalable relational database chosen for data persistence of Prompt records.
   - Initialized via a dedicated Docker container.

4. **Cache (Redis)**:
   - Integrated as the single source of truth for the `view_count` on individual prompts.
   - Whenever a `GET /prompts/:id/` occurs, the count is incremented in Redis, providing fast atomic operations suitable for a high-volume metric.

5. **DevOps (Docker)**:
   - Orchestrated the entire stack using `docker-compose`.
   - The backend handles its migrations aggressively upon startup.
   - The frontend is served cleanly using Angular CLI's development server wrapped within a container for simplicity.


## Prerequisites

- [Docker](https://www.docker.com/get-started) installed on your machine.
- [Docker Compose](https://docs.docker.com/compose/install/) (usually ships with Docker Desktop).

## Setup Instructions

1. **Clone the repository** (if you haven't already):
   ```bash
   # navigate to your desired directory
   git clone <repository_url>
   cd assessment
   ```

2. **Run Docker Compose**:
   To start the entire full-stack application (Frontend, Backend, PostgreSQL, Redis), simply run:
   ```bash
   docker-compose up --build
   ```
   > **Note**: On the first run, it might take a few moments for the database to fully initialize, the Angular packages to install within the frontend container, and the backend to apply schemas. 

3. **Access the Application**:
   - **Frontend UI**: Open your browser and navigate to `http://localhost:80` (or `http://localhost:4200` depending on port routing, default bound to 80).
   - **Backend API**: Running on `http://localhost:8000/prompts/`.
   
   *Tip: Use the "New Prompt" button in the frontend to add test prompts.*

## Assumptions & Simplifications

- Focused on a cohesive monolithic setup via Docker to maintain the instruction of "clean, working solution over adding too many features".
- Relied on the host's standard `ng serve` within the Dockerfile to bypass complex multi-stage NGINX build-processes for standard evaluations.
