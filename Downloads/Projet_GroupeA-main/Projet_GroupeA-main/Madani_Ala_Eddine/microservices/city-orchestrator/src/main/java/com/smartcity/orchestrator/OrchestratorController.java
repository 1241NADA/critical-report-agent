package com.smartcity.orchestrator;


import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import com.smartcity.orchestrator.dto.Transport;
import com.smartcity.orchestrator.stubs.air.GetAirQualityResponse;

@RestController
@RequestMapping("/api/orchestrator")
public class OrchestratorController {

    @Autowired
    private EmergencyServiceClient emergencyServiceClient;

    @Autowired
    private RestTemplate restTemplate;
    
    @Autowired
    private GeminiService geminiService; // Injecter le service
    @Autowired
    private AirQualityClient airQualityClient;

    // L'URL du service mobilité (via localhost pour l'instant)
    private final String MOBILITY_URL = "http://mobility-service:8081/api/transports";
    // Endpoint pour tester l'appel gRPC via REST
    @PostMapping("/emergency")
    public String triggerEmergency(@RequestParam String type, 
                                   @RequestParam String location, 
                                   @RequestParam String description) {
        
        System.out.println("Orchestrateur: Reçu demande urgence " + type);
        
        // Appel au microservice gRPC via le client
        String response = emergencyServiceClient.sendEmergencyAlert(type, location, description);
        
        return "Orchestrateur a contacté les urgences. Réponse : " + response;
    }
    
 // --- NOUVEAU : Endpoint Orchestré (Scénario Métier) ---
    @GetMapping("/plan-trip")
    public List<Transport> planTrip() {
        
        // 1. Appel REST au service Mobilité
        // On récupère un tableau de Transport[], qu'on convertit en List
        Transport[] response = restTemplate.getForObject(MOBILITY_URL, Transport[].class);
        List<Transport> transports = Arrays.asList(response);

        // 2. (Simulation Logique Métier)
        // Ici, on pourrait appeler le service SOAP AirQuality.
        // Si l'air est mauvais, on filtrerait pour ne garder que le MÉTRO.
        
        boolean airIsPolluted = true; // Mettre à 'true' pour tester le filtrage
        
        if (airIsPolluted) {
            System.out.println("⚠️ Alerte Pollution : Filtrage des bus...");
            return transports.stream()
                    .filter(t -> "METRO".equalsIgnoreCase(t.getType()) || "TRAM".equalsIgnoreCase(t.getType()))
                    .collect(Collectors.toList());
        }

        return transports;
    }
    @GetMapping("/air-quality")
    public List<Map<String, Object>> airquality() {
        
        List<Map<String, Object>> results = new ArrayList<>();
        
        List<String> zonesToCheck = List.of(
        		  "Ariana", 
                  "Charguia 1", 
                  "Charguia 2",
                  "Centre Urbain Nord", 
                  "Jardin Japonais", 
                  "El Manar", 
                  "Centre-ville", 
                  "Lac",
                  "Belvédère",
                  "La Marsa",
                  "Banlieue Nord",
                  "Route X"
        );

        for (String zone : zonesToCheck) {
            try {
                GetAirQualityResponse res = airQualityClient.getAirQuality(zone);
                
                // On crée un objet structuré pour chaque zone
                Map<String, Object> data = new HashMap<>();
                data.put("zone", res.getZone());
                data.put("aqi", res.getAqi());
                data.put("status", res.getStatus());
                data.put("co2", res.getCo2());
                
                results.add(data);
            } catch (Exception e) {
                // On ignore les erreurs pour cette zone
            }
        }
        
        return results;
    }
    
    @PostMapping("/chat")
    public Map<String, String> chatWithAI(@RequestBody Map<String, String> request) {
        String question = request.get("message");

        // 1. Récupérer les données fraîches (Mobilité)
        String mobilityJson = "[]";
        try {
            Transport[] transports = restTemplate.getForObject("http://mobility-service:8081/api/transports", Transport[].class);
            mobilityJson = Arrays.toString(transports); // Conversion rapide en String
        } catch (Exception e) { mobilityJson = "Données mobilité indisponibles"; }

StringBuilder airBuilder = new StringBuilder();
        
        // Ajout de vos nouvelles zones ici :
        List<String> zonesToCheck = List.of(
            "Ariana", 
            "Charguia 1", 
            "Charguia 2",
            "Centre Urbain Nord", 
            "Jardin Japonais", 
            "El Manar", 
            "Centre-ville", 
            "Lac",
            "Belvédère",
            "La Marsa",
            "Banlieue Nord",
            "Route X"
        );

        for (String zone : zonesToCheck) {
            try {
                GetAirQualityResponse res = airQualityClient.getAirQuality(zone);
                // ... (votre code existant qui append le résultat) ...
                airBuilder.append(String.format("- Zone: %s | AQI: %d | Status: %s | CO2: %s\n", res.getZone(), res.getAqi(), res.getStatus(),res.getCo2()));
            } catch (Exception e) {
                // Ignorer les erreurs pour ne pas bloquer
            }
        }
        
        String airJson = airBuilder.toString();

        // 3. Demander à Gemini
        String aiResponse = geminiService.analyzeData(question, mobilityJson, airJson);

        return Map.of("response", aiResponse);
    }
}