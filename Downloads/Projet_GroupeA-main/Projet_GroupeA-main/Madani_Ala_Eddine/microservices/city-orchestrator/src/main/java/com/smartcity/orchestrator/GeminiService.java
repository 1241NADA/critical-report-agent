package com.smartcity.orchestrator;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;
import java.util.Map;
import java.util.List;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    // L'URL de base (SANS la clé ici)
    private final String GEMINI_URL_BASE = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
    
    private final RestTemplate restTemplate = new RestTemplate();

    public String analyzeData(String userQuestion, String mobilityDataJson, String airQualityDataJson) {
        
        // Debug : Afficher dans la console Docker pour être sûr que la clé est lue
        System.out.println("Tentative appel Gemini avec clé : " + (apiKey != null ? "PRESENTE" : "ABSENTE"));

        String prompt = """
                Tu es un assistant intelligent pour une Smart City.
                Voici les données temps réel de la ville :
                
                1. TRANSPORTS (JSON) : %s
                2. QUALITÉ AIR (Texte) : %s
                
                Question du citoyen : "%s"
                
                Consignes :
                - Réponds de manière utile et concise.
                - Si le citoyen demande un trajet, analyse les retards.
                - Si l'air est mauvais, déconseille le vélo ou la marche.
                - N'invente pas de données, utilise le JSON fourni.
                """.formatted(mobilityDataJson, airQualityDataJson, userQuestion);

        Map<String, Object> body = Map.of(
            "contents", List.of(Map.of("parts", List.of(Map.of("text", prompt))))
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        // On n'utilise plus le header pour la clé, on repasse par l'URL

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);

        try {
            // CONSTRUCTION DE L'URL FINALE
            // C'est ici que ça doit être parfait : URL + "?key=" + Clé
            String finalUrl = GEMINI_URL_BASE + "?key=" + apiKey;

            Map response = restTemplate.postForObject(finalUrl, request, Map.class);
            
            if (response != null && response.containsKey("candidates")) {
                List candidates = (List) response.get("candidates");
                if (!candidates.isEmpty()) {
                    Map firstCandidate = (Map) candidates.get(0);
                    Map content = (Map) firstCandidate.get("content");
                    List parts = (List) content.get("parts");
                    return (String) ((Map) parts.get(0)).get("text");
                }
            }
            return "Aucune réponse de l'IA.";
            
        } catch (Exception e) {
            e.printStackTrace();
            return "Erreur Gemini: " + e.getMessage();
        }
    }
}