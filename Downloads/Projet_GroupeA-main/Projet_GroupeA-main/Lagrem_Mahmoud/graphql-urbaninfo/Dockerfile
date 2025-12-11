# Étape 1 : Utiliser une image Node.js officielle
FROM node:18

# Étape 2 : Définir le répertoire interne de travail
WORKDIR /app

# Étape 3 : Copier uniquement les fichiers nécessaires pour l’installation
COPY package*.json ./

# Étape 4 : Installer les dépendances
RUN npm install --legacy-peer-deps


# Étape 5 : Copier le reste du projet dans l’image
COPY . .

# Étape 6 : Exposer le port du serveur GraphQL
EXPOSE 4000

# Étape 7 : Démarrer le service
CMD ["npm", "start"]
