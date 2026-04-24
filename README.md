# Portfolio Website - ECS Fargate

A modern, responsive portfolio website built with React and Vite, containerized for deployment on AWS ECS Fargate.

## Features

- ⚡ **Fast & Optimized** - Built with Vite for lightning-fast development and production builds
- 🎨 **Responsive Design** - Mobile-first approach with modern UI components
- 🐳 **Docker Ready** - Includes Dockerfile and docker-compose for local development and container deployment
- 🚀 **ECS Fargate Ready** - Configured for AWS ECS Fargate deployment
- 🔍 **SEO Optimized** - Clean semantic HTML structure
- 📦 **Lightweight** - Minimal dependencies for optimal performance

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   └── Footer.jsx
├── App.jsx
└── main.jsx
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Docker (optional, for containerized development)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Docker

### Build Docker Image

```bash
docker build -t portfolio:latest .
```

### Run with Docker Compose

```bash
docker-compose up
```

The application will be served on `http://localhost:80`

## Deployment

### AWS ECS Fargate

This project is configured for deployment on AWS ECS Fargate:

1. Build and push the Docker image to your ECR repository
2. Update your ECS task definition with the image URI
3. Deploy to your ECS cluster

## Configuration

- **Vite Config**: See [vite.config.js](vite.config.js)
- **ESLint**: See [eslint.config.js](eslint.config.js)
- **Docker**: See [Dockerfile](Dockerfile) and [docker-compose.yaml](docker-compose.yaml)
- **Nginx**: Static file serving configuration in [nginx/default.conf](nginx/default.conf)
