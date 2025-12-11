# **🏙️ Smart City AI Platform \- Projet SOC**

Auteur : Ala Eddine Madani  
Groupe : A  
Année : 2025-2026

## **📋 Description**

Plateforme de services urbains interopérables intégrant une orchestration intelligente assistée par IA (Gemini). Le projet permet de consulter les transports, la qualité de l'air, les citoyens et de gérer des alertes d'urgence.

## **🏗️ Architecture Technique**

### **Frontend**

* **Framework :** Angular 17 (Standalone Components)  
* **Design :** Cyberpunk / Glassmorphism  
* **Fonctionnalités :** Dashboard temps réel, Chatbot IA, Appel gRPC.

### **Microservices (Backend)**

1. **API Gateway (Port 8080\)** : Spring Cloud Gateway.  
2. **Mobility Service (Port 8081\)** : REST \+ MySQL (Gestion des transports).  
3. **Air Quality Service (Port 8082\)** : SOAP (Données environnementales).  
4. **Citizen Service (Port 8083\)** : GraphQL (Annuaire citoyens).  
5. **Emergency Service (Port 9090\)** : gRPC (Gestion critique des alertes).  
6. **City Orchestrator (Port 8084\)** : Aggrégateur \+ Client Gemini AI.

## **🚀 Installation et Lancement**

### **Pré-requis**

* Docker & Docker Compose  
* Node.js (pour le frontend localement)

### **1\. Démarrer les Microservices**

Dans le dossier microservices :

`docker-compose up --build`


*Attendre que les 6 conteneurs et la base de données soient opérationnels.*

### **2\. Démarrer le Frontend**

Dans le dossier frontend/smart-city-client :
```
npm install  
ng serve
```

Accéder à l'application via : **http://localhost:4200**

## **📂 Structure du projet**

* /microservices : Contient tous les projets Spring Boot et le docker-compose.yml.  
* /frontend : Contient le projet Angular.  
* database.sql : Dump de la base de données MySQL (Mobilité).

## **🤖 Fonctionnalités IA**

L'orchestrateur utilise le modèle **Gemini 2.5 Flash** pour analyser les données JSON (Transport \+ Air) et fournir des recommandations contextuelles aux citoyens via le Chatbot.