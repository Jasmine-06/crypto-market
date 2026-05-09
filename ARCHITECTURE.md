# System Architecture - Crypo Platform

This document outlines the technical architecture and data flow of the Crypo real-time market intelligence platform.

## System Overview

The platform is designed for high-concurrency real-time data delivery using a decoupled architecture between data ingestion and client delivery.

```mermaid
graph TD
    subgraph External
        CG[CoinGecko API]
    end

    subgraph Backend_Services
        PW[Price Worker Process]
        API[Express API Server]
        SIO[Socket.io Server]
    end

    subgraph Storage
        DB[(PostgreSQL)]
        Cache[(Memory Cache)]
    end

    subgraph Clients
        FE[Next.js Frontend]
        WC[Web Clients]
    end

    CG -->|Polling 60s| PW
    PW -->|Process & Filter| Cache
    PW -->|Persistent History| DB
    PW -->|Broadcast| SIO
    
    FE -->|HTTP/REST| API
    FE -->|WebSocket| SIO
    
    API -->|Query| DB
    API -->|Read| Cache
    
    SIO -->|Real-time Streams| WC
```

## Core Components

### 1. Data Ingestion (Price Worker)
A dedicated background process responsible for:
- Polling the CoinGecko API for top 10+ cryptocurrencies.
- Handling rate limits via a resilient Circuit Breaker pattern.
- Calculating real-time deltas and volatility metrics.
- Persisting historical snapshots to PostgreSQL for time-series analysis.
- Triggering the Alert Engine.

### 2. Alert Engine
Embedded within the Price Worker for maximum efficiency:
- Evaluates active user-defined price triggers (Above/Below) on every price update.
- Marks triggered alerts and logs them to the database.
- Emits real-time `alert_triggered` events via WebSockets to connected users.

### 3. API Layer (Express)
Stateless REST API handling:
- **Authentication**: JWT-based secure auth with password hashing.
- **Resource Management**: CRUD operations for user alerts and portfolio positions.
- **Resilient Proxies**: High-performance endpoints for live and historical data with built-in database fallbacks if the external API is unreachable.

### 4. Real-time Layer (Socket.io)
Bi-directional communication channel:
- Broadcasts live price updates to all connected clients every minute.
- Provides private rooms for user-specific notifications and alert triggers.
- Implements auto-reconnect logic on the client side.

### 5. Storage Layer
- **PostgreSQL**: Primary persistent storage for user data, alert configurations, and price history.
- **In-Memory Cache**: Tier-1 cache for live prices and history ranges to mitigate external API rate limits.

## Resilience Patterns

- **Circuit Breaker**: Prevents cascading failures and permanent IP bans by pausing API calls when 429 (Rate Limit) errors are detected.
- **Database Fallback**: The system serves the "Last Known Good" data from the database if the external price source becomes unavailable.
- **Hydration Guarding**: Prevents SSR/Client mismatches by using a mounting phase for interactive components.
