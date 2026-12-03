# Docker image of the Kasa API, used to deploy it on a server (e.g. a VPS with Coolify).

# 1. Install the production dependencies.
# The full Node image has the build tools needed if sqlite3 has to be compiled.
FROM node:22-bookworm AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# 2. Lightweight image that runs the API
FROM node:22-bookworm-slim
ENV NODE_ENV=production
WORKDIR /app
COPY --from=dependencies /app/node_modules ./node_modules
# Owned by the unprivileged "node" user, who must write the SQLite database and the uploads
COPY --chown=node:node . .
USER node

EXPOSE 3000

# The image has no curl: the health check calls the API with Node's fetch
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://localhost:' + (process.env.PORT || 3000) + '/api/properties').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"

CMD ["node", "bin/www"]
