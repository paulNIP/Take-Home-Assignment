FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml* ./

# Install pnpm and dependencies
RUN npm install -g pnpm && pnpm install

# Copy source
COPY . .

# Build TypeScript
RUN pnpm run build

EXPOSE 5300

CMD ["node", "dist/server.js"]
