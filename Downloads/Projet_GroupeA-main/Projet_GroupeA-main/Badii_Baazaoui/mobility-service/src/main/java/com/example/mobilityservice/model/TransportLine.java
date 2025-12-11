package com.example.mobilityservice.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data // Génère getters, setters, toString via Lombok
@NoArgsConstructor
@AllArgsConstructor

public class TransportLine {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name; // Ex: "Ligne B - Centre Ville"
    private String type; // Ex: "BUS", "METRO", "TRAM"

    // Répond à l'exigence : "suivi de l'état du trafic, avec les retards" [cite: 20]
    private String trafficStatus; // Ex: "ON_TIME", "DELAYED", "CANCELLED"
}
