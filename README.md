# Crypo - Real-Time Market Intelligence Platform

![Project Banner](https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&q=80&w=2000)

## Overview
Crypo is a production-grade SaaS platform designed for institutional-grade cryptocurrency monitoring. It features real-time price synchronization, a sophisticated alert engine, and a high-fidelity command palette for rapid navigation. Built with a focus on resilience, the platform maintains 100% uptime by falling back to local database snapshots when external price sources are rate-limited.

## Tech Stack & Justification

| Technology | Role | Justification |
| :--- | :--- | :--- |
| **Bun** | Runtime | 3x faster than Node.js for high-frequency price processing and API performance. |
| **Next.js 15** | Frontend | Utilizes App Router and React Server Components for optimal SEO and performance. |
| **PostgreSQL** | Database | Relational integrity for user alerts and robust support for time-series price data. |
| **Drizzle ORM** | ORM | Lightweight, type-safe, and generates zero-overhead SQL queries. |
| **Socket.io** | Real-time | Reliable WebSocket implementation with automatic reconnection and room-based scaling. |
| **TailwindCSS** | Styling | Highly customizable utility-first framework for the institutional Coinbase-style UI. |

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Bun (optional, for local development)

### One-Command Setup
```bash
# Clone the repository
git clone https://github.com/your-username/crypo.git

# Navigate and start all services
cd crypo
docker-compose up --build
```

The application will be available at:
- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:4000/api/v1](http://localhost:4000/api/v1)

## Demo Credentials
Use these credentials to explore the platform without registration:
- **Email**: `demo@kuvaka.io`
- **Password**: `demo123`

## Architecture
The platform utilizes a **Decoupled Worker Pattern**. A background process polls the CoinGecko API and broadcasts updates via WebSockets, while the main API server handles RESTful requests. 

Detailed specifications can be found in [ARCHITECTURE.md](./ARCHITECTURE.md).

## Key Features
- **Global Command Palette**: Press `Cmd + K` to search assets or navigate the platform instantly.
- **Resilient Fallbacks**: If CoinGecko is down, the platform automatically serves the last known good prices from the DB.
- **Smart Alerts**: Set price triggers (Above/Below) and receive real-time "Toast" and persistent notifications.
- **Institutional UI**: High-fidelity charts with dynamic ranges (1H to 1Y) and premium glassmorphism aesthetics.

## API Documentation
| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/auth/register` | `POST` | Create a new user account. |
| `/auth/login` | `POST` | Authenticate and receive a JWT. |
| `/prices/live` | `GET` | Get real-time prices for top 10+ coins. |
| `/prices/history/:id` | `GET` | Get historical data for a specific coin with range support. |
| `/alerts` | `POST` | Create a new price trigger. |
| `/notifications` | `GET` | Retrieve unread notifications. |

## Known Limitations
- **API Quota**: Using CoinGecko Free Tier (max 30 calls/min). Background worker is tuned to 60s polling to ensure stability.
- **Portfolio Execution**: The "Quick Buy" feature is currently a UI prototype and requires integration with an exchange execution engine.
- **Testing**: Core services are covered by integration tests, but UI interaction tests are still in progress.
