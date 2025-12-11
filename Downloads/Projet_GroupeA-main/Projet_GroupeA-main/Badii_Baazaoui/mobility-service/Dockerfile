# Étape 1 : Utiliser une image Java légère comme base
FROM eclipse-temurin:17-jdk-alpine

# Étape 2 : Créer un dossier pour l'application
WORKDIR /app

# Étape 3 : Copier le fichier JAR généré depuis le dossier target vers l'image
# Note : Adaptez le nom du JAR si nécessaire
COPY target/*.jar app.jar

# Étape 4 : Exposer le port que votre application utilise (défini dans application.properties)
EXPOSE 8081

# Étape 5 : Commande pour lancer l'application
ENTRYPOINT ["java", "-jar", "app.jar"]