package com.enicar.airqualityservice;

import com.smartcity.airquality.GetAirQualityRequest;
import com.smartcity.airquality.GetAirQualityResponse;
import org.springframework.ws.server.endpoint.annotation.Endpoint;
import org.springframework.ws.server.endpoint.annotation.PayloadRoot;
import org.springframework.ws.server.endpoint.annotation.RequestPayload;
import org.springframework.ws.server.endpoint.annotation.ResponsePayload;

import java.time.LocalDateTime;

@Endpoint
public class AirQualityEndpoint {

    private static final String NAMESPACE_URI = "http://smartcity.com/airquality";

    @PayloadRoot(namespace = NAMESPACE_URI, localPart = "GetAirQualityRequest")
    @ResponsePayload
    public GetAirQualityResponse getAirQuality(@RequestPayload GetAirQualityRequest request) {
        GetAirQualityResponse response = new GetAirQualityResponse();
        
        String zone = request.getZone();
        response.setZone(zone);
        response.setTimestamp(LocalDateTime.now().toString());

        if ("Charguia 1".equalsIgnoreCase(zone) || "Charguia 2".equalsIgnoreCase(zone)) {
            response.setAqi(215); 
            response.setCo2(850.0);
            response.setStatus("DANGEREUX - Zone Industrielle saturée");
        } 
        else if ("Centre Urbain Nord".equalsIgnoreCase(zone)) {
            response.setAqi(145); 
            response.setCo2(600.5);
            response.setStatus("Mauvais - Embouteillages majeurs");
        }
        else if ("Centre-ville".equalsIgnoreCase(zone)) {
            response.setAqi(158); 
            response.setCo2(510.5);
            response.setStatus("Mauvais - Trafic intense");
        }

        // 2. ZONES RÉSIDENTIELLES / MIXTES
        else if ("Ariana".equalsIgnoreCase(zone)) {
            response.setAqi(85); 
            response.setCo2(420.0);
            response.setStatus("Moyen - Densité élevée");
        }
        else if ("El Manar".equalsIgnoreCase(zone)) {
            response.setAqi(65); 
            response.setCo2(390.0);
            response.setStatus("Moyen - Ventilé (Hauteur)");
        }

        // 3. ZONES VERTES / PROPRES
        else if ("Jardin Japonais".equalsIgnoreCase(zone) || "Belvédère".equalsIgnoreCase(zone)) {
            response.setAqi(35); 
            response.setCo2(310.0);
            response.setStatus("Bon - Espace vert");
        }
        else if ("Parc".equalsIgnoreCase(zone) || "Lac".equalsIgnoreCase(zone)) {
            response.setAqi(25); 
            response.setCo2(305.0);
            response.setStatus("Excellent - Air pur");
        }
        
        // 4. BANLIEUES
        else if ("Banlieue Nord".equalsIgnoreCase(zone) || "La Marsa".equalsIgnoreCase(zone)) {
            response.setAqi(40); 
            response.setCo2(350.0);
            response.setStatus("Bon");
        }
        
        // CAS PAR DÉFAUT
        else {
            response.setAqi(50);
            response.setCo2(380.0);
            response.setStatus("Données inconnues (Moyen par défaut)");
        }

        return response;
    }
}