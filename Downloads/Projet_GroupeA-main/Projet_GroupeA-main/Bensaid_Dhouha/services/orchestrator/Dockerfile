FROM node:18-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --production --silent
COPY . .
EXPOSE 3005
CMD ["node","src/index.js"]
