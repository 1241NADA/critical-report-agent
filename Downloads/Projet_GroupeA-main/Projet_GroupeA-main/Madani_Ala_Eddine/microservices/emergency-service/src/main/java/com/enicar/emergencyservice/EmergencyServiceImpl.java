package com.enicar.emergencyservice;

import com.smartcity.emergency.stubs.EmergencyRequest;
import com.smartcity.emergency.stubs.EmergencyResponse;
import com.smartcity.emergency.stubs.EmergencyServiceGrpc;
import io.grpc.stub.StreamObserver;
import net.devh.boot.grpc.server.service.GrpcService;

// @GrpcService permet à Spring Boot de détecter et lancer ce service gRPC
@GrpcService
public class EmergencyServiceImpl extends EmergencyServiceGrpc.EmergencyServiceImplBase {

    @Override
    public void declareEmergency(EmergencyRequest request, StreamObserver<EmergencyResponse> responseObserver) {
        
        System.out.println("ALERT REÇUE : " + request.getType() + " à " + request.getLocation());

        // Traitement simple (Logique métier)
        String status = "PRIS_EN_COMPTE";
        String message = "Equipe d'intervention envoyée vers " + request.getLocation();

        if (request.getType().equalsIgnoreCase("INCENDIE")) {
            message = "Pompiers alertés en priorité !";
        }

        // Construction de la réponse
        EmergencyResponse response = EmergencyResponse.newBuilder()
                .setStatus(status)
                .setMessage(message)
                .build();

        // Envoi de la réponse au client
        responseObserver.onNext(response);
        
        // Fermeture de la connexion (fin de l'échange)
        responseObserver.onCompleted();
    }
}