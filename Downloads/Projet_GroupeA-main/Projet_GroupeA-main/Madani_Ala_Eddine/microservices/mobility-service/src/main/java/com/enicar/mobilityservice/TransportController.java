package com.enicar.mobilityservice;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/transports")
public class TransportController {

    @Autowired
    private TransportRepository transportRepository;

    // Récupérer tous les transports
    @GetMapping
    public List<Transport> getAllTransports() {
        return transportRepository.findAll();
    }

    // Récupérer un transport par ID
    @GetMapping("/{id}")
    public Transport getTransportById(@PathVariable Long id) {
        return transportRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transport non trouvé avec l'id : " + id));
    }

    // Ajouter un nouveau transport (Utile pour tester)
    @PostMapping
    public Transport createTransport(@RequestBody Transport transport) {
        return transportRepository.save(transport);
    }
    
    // Mettre à jour (ex: signaler un retard)
    @PutMapping("/{id}")
    public Transport updateTransport(@PathVariable Long id, @RequestBody Transport transportDetails) {
        Transport transport = transportRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transport non trouvé"));
        
        transport.setEtat(transportDetails.getEtat());
        transport.setPosition(transportDetails.getPosition());
        
        return transportRepository.save(transport);
    }
}