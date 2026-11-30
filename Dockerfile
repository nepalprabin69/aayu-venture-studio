# syntax=docker/dockerfile:1

# ---- deps: install dependencies with bun ----
FROM oven/bun:1.2-alpine AS deps
WORKDIR /app
COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile

# ---- build: produce the Nitro output ----
FROM oven/bun:1.2-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Force the Node server preset (the default here builds for Cloudflare Workers)
ENV NITRO_PRESET=node-server
RUN bun run build

# ---- runner: small Node image serving the build ----
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

COPY --from=build /app/.output ./.output

EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
