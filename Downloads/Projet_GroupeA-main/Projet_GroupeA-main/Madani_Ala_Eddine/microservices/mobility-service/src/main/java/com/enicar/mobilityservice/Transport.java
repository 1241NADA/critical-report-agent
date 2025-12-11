package com.enicar.mobilityservice;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data // Génère Getters, Setters, toString, etc. via Lombok
@NoArgsConstructor
@AllArgsConstructor
public class Transport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String ligne;      // Ex: "Bus 12", "Métro A"
    private String type;       // Ex: "BUS", "METRO", "TRAM"
    private String position;   // Ex: "Gare Centrale"
    private String etat;       // Ex: "A l'heure", "Retard", "Annulé"
}