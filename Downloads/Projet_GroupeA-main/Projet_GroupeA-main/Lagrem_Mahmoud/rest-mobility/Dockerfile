# rest-mobility/Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files and install
COPY package.json package-lock.json* ./
RUN npm ci --production --silent

# Copy source
COPY . .

EXPOSE 3001
CMD ["node", "src/index.js"]
