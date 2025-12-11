# build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci
COPY . .
RUN npm run build

# production stage
FROM nginx:stable-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
# copy custom nginx conf if needed (optional)
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
