package com.example.mobilityservice.controller;

import com.example.mobilityservice.model.TransportLine;
import com.example.mobilityservice.repository.TransportLineRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mobility")
@Tag(name = "Mobility Service", description = "Gestion des transports et du trafic")

public class MobilityController {
    @Autowired
    private TransportLineRepository repository;

    // 1. Consulter toutes les lignes [cite: 19]
    @GetMapping("/lines")
    @Operation(summary = "Lister toutes les lignes de transport")
    public List<TransportLine> getAllLines() {
        return repository.findAll();
    }

    // 2. Consulter une ligne spécifique
    @GetMapping("/lines/{id}")
    @Operation(summary = "Obtenir les détails d'une ligne par son ID")
    public TransportLine getLineById(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ligne non trouvée !"));
    }

    // 3. Ajouter une ligne (utile pour peupler la base au début)
    @PostMapping("/lines")
    @Operation(summary = "Ajouter une nouvelle ligne de transport")
    public TransportLine createLine(@RequestBody TransportLine line) {
        return repository.save(line);
    }

    // 4. Mettre à jour l'état du trafic (Simulation temps réel) [cite: 20]
    @PutMapping("/lines/{id}/traffic")
    @Operation(summary = "Mettre à jour l'état du trafic (Retard, Annulation)")
    public TransportLine updateTraffic(@PathVariable Long id, @RequestParam String status) {
        TransportLine line = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ligne non trouvée !"));
        line.setTrafficStatus(status);
        return repository.save(line);
    }
}
