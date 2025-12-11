package com.example.mobilityservice.repository;

import com.example.mobilityservice.model.TransportLine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository

public interface TransportLineRepository extends JpaRepository<TransportLine, Long> {
    // Méthode personnalisée pour trouver par type (ex: chercher tous les BUS)
    List<TransportLine> findByType(String type);
}
