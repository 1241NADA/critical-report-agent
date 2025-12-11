# Étape 1 : Image de base (Java 17)
FROM eclipse-temurin:17-jdk-alpine

# Étape 2 : Répertoire de travail
WORKDIR /app

# Étape 3 : Copie du JAR
# Astuce : Le *.jar prendra automatiquement le fichier généré par Maven
COPY target/*.jar app.jar

# Étape 4 : Exposer le port 8082 (Spécifique au service SOAP)
EXPOSE 8082

# Étape 5 : Lancement
ENTRYPOINT ["java", "-jar", "app.jar"]