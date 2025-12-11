package com.example.airqualityservice;

import com.smartcity.airquality.GetAirQualityRequest;
import com.smartcity.airquality.GetAirQualityResponse;
import org.springframework.ws.server.endpoint.annotation.Endpoint;
import org.springframework.ws.server.endpoint.annotation.PayloadRoot;
import org.springframework.ws.server.endpoint.annotation.RequestPayload;
import org.springframework.ws.server.endpoint.annotation.ResponsePayload;

@Endpoint
public class AirQualityEndpoint {
    private static final String NAMESPACE_URI = "http://smartcity.com/airquality";

    @PayloadRoot(namespace = NAMESPACE_URI, localPart = "getAirQualityRequest")
    @ResponsePayload
    public GetAirQualityResponse getAirQuality(@RequestPayload GetAirQualityRequest request) {
        GetAirQualityResponse response = new GetAirQualityResponse();

        // Simulation de données (Logique Métier)
        String city = request.getCity();

        if ("Tunis".equalsIgnoreCase(city)) {
            response.setAqi(45);
            response.setStatus("Bon");
            response.setDetails("Ciel dégagé, peu de pollution.");
        } else if ("Paris".equalsIgnoreCase(city)) {
            response.setAqi(110);
            response.setStatus("Moyen");
            response.setDetails("Pic de pollution aux particules fines.");
        } else {
            response.setAqi(80);
            response.setStatus("Inconnu");
            response.setDetails("Données non disponibles pour cette zone.");
        }

        return response;
    }
}
