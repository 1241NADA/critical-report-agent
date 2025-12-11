package com.smartcity.orchestrator;

import com.smartcity.emergency.stubs.EmergencyRequest;
import com.smartcity.emergency.stubs.EmergencyResponse;
import com.smartcity.emergency.stubs.EmergencyServiceGrpc;
import net.devh.boot.grpc.client.inject.GrpcClient;
import org.springframework.stereotype.Service;

@Service
public class EmergencyServiceClient {

    // On injecte le Stub (le client généré). Le nom "emergency-service" doit matcher celui du properties.
    @GrpcClient("emergency-service")
    private EmergencyServiceGrpc.EmergencyServiceBlockingStub emergencyStub;

    public String sendEmergencyAlert(String type, String location, String description) {
        // Création de la requête gRPC
        EmergencyRequest request = EmergencyRequest.newBuilder()
                .setType(type)
                .setLocation(location)
                .setDescription(description)
                .build();

        // Appel distant (Synchronous / Blocking)
        EmergencyResponse response = emergencyStub.declareEmergency(request);

        // Retourne le message reçu du serveur gRPC
        return response.getMessage();
    }
}