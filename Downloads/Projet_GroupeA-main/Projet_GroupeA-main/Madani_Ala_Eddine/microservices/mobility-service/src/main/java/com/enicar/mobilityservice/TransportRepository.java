package com.enicar.mobilityservice;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TransportRepository extends JpaRepository<Transport, Long> {
    // Spring Data JPA génère automatiquement les méthodes CRUD (save, findAll, findById...)
    // Vous pouvez ajouter des méthodes personnalisées si besoin, ex:
    // List<Transport> findByType(String type);
}