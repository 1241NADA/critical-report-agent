FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --production --silent

COPY . .

EXPOSE 3002
CMD ["node", "src/server.js"]
