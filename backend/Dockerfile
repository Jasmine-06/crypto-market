# Stage 1: Install dependencies
FROM oven/bun:alpine AS deps
WORKDIR /app
COPY package.json bun.lockb* ./
RUN bun install --frozen-lockfile

# Stage 2: Production runner
FROM oven/bun:alpine AS runner
WORKDIR /app

ENV NODE_ENV production

# Copy dependencies
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Expose the port your express app runs on (assuming 8080 or 3001)
EXPOSE 3001

CMD ["bun", "run", "src/index.ts"]
