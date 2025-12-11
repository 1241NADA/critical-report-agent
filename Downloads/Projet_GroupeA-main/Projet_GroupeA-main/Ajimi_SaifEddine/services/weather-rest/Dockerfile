# Image de base Node.js
FROM node:18

# Définir le répertoire de travail
WORKDIR /app

# Copier package.json et installer les dépendances
COPY package.json package-lock.json* ./
RUN npm install

# Copier le fichier serveur
COPY server.js .

# Exposer le port du service
EXPOSE 3003

# Commande pour démarrer le service
CMD ["npm", "start"]
