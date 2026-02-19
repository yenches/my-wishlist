# My Wishlist

This is a Next.js application for managing and sharing a wishlist. It uses Tailwind CSS for styling, Framer Motion for animations, and Prisma ORM with SQLite for data persistence.

## Features

- **Public Wishlist:** View items with sorting (Newest, Price Ascending, Price Descending).
- **Admin Panel:** Manage wishlist items (Add, Edit, Delete). Accessible at `/admin`.
- **Responsive Design:** Optimized for mobile and desktop.
- **Dockerized:** Ready for deployment with Docker and Docker Compose.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [Docker](https://www.docker.com/) & Docker Compose (optional, for containerized run)

## Getting Started

### 1. Local Development

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd my-wishlist
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Setup Environment Variables:**
    Copy `.env.example` to `.env`:
    ```bash
    cp .env.example .env
    ```
    Ensure `DATABASE_URL="file:./dev.db"` is set.

4.  **Initialize Database:**
    Generate the Prisma client and push the schema to the SQLite database:
    ```bash
    npx prisma generate
    npx prisma db push
    ```

5.  **Run the development server:**
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser.

### 2. Running with Docker Compose (Recommended)

This is the easiest way to run the application in a production-like environment with persistent data.

1.  **Build and start the container:**
    ```bash
    docker-compose up -d --build
    ```

    The application will be available at [http://localhost:3000](http://localhost:3000).

2.  **Data Persistence:**
    The SQLite database is stored in the `./data` directory on your host machine, mapped to `/app/data` inside the container. This ensures your wishlist items are saved even if you restart the container.

3.  **Stop the container:**
    ```bash
    docker-compose down
    ```

### 3. Running with Docker (Manual)

If you prefer to build and run the image manually without Compose:

1.  **Build the image:**
    ```bash
    docker build -t my-wishlist .
    ```

2.  **Run the container:**
    ```bash
    docker run -p 3000:3000 -v $(pwd)/data:/app/data my-wishlist
    ```
    *Note: The volume mapping `-v $(pwd)/data:/app/data` is crucial for persisting the database.*

## Project Structure

- `app/`: Next.js App Router pages and API routes.
- `components/`: Reusable UI components.
- `lib/`: Utility functions and Prisma client instance.
- `prisma/`: Database schema and migrations.
- `public/`: Static assets.

## CI/CD

The project includes a GitHub Actions workflow (`.github/workflows/ci.yml`) that automatically:
- Installs dependencies.
- Runs linting (`npm run lint`).
- Validates the Prisma schema.
- Verifies the Docker build.

## License

MIT
