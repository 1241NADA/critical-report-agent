# On part d'une image légère de Java 17
FROM eclipse-temurin:17-jdk-alpine

# On crée un volume temporaire (utile pour Tomcat)
VOLUME /tmp

# On copie le fichier JAR généré (target/nom-du-projet.jar) vers app.jar
# L'étoile *.jar permet de ne pas se soucier de la version (0.0.1-SNAPSHOT)
COPY target/*.jar app.jar

# La commande de démarrage
ENTRYPOINT ["java","-jar","/app.jar"]