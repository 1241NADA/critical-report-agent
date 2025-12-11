FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY src ./src
COPY wsdl ./wsdl

EXPOSE 3003

CMD ["node", "src/index.js"]
