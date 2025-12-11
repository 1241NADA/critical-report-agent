package com.enicar.mobilityservice;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class MobilityServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(MobilityServiceApplication.class, args);
	}
	
	@Bean
	CommandLineRunner start(TransportRepository transportRepository) {
	    return args -> {
	        // On insère les données SEULEMENT si la table est vide
	        if (transportRepository.count() == 0) {
	            transportRepository.save(new Transport(null, "Bus 24", "BUS", "Centre Ville", "A l'heure"));
	            transportRepository.save(new Transport(null, "Metro B", "METRO", "Terminus Nord", "Retard 5 min"));
	            transportRepository.save(new Transport(null, "Tram T1", "TRAM", "Station Université", "A l'heure"));
	            System.out.println("Base de données MySQL initialisée avec les données de test !");
	        } else {
	            System.out.println("La base de données contient déjà des données, pas d'insertion.");
	        }
	    };
	}

}
