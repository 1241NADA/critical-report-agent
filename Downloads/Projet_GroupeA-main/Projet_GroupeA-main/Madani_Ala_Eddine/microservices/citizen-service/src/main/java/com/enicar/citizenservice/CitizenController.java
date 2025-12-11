package com.enicar.citizenservice;

import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Controller
public class CitizenController {

    private final List<Citizen> citizens = new ArrayList<>();

    public CitizenController() {
        // Données bouchon (Mock data)
        citizens.add(new Citizen(1L, "Ahmed Ben Ali", "ahmed@mail.com", "Centre-ville", 34));
        citizens.add(new Citizen(2L, "Sarra Tounsi", "sarra@mail.com", "Lac 2", 28));
        citizens.add(new Citizen(3L, "Karim Ouali", "karim@mail.com", "Centre-ville", 45));
    }

    // Doit correspondre exactement au nom dans 'type Query' du fichier schema.graphqls
    @QueryMapping
    public List<Citizen> getAllCitizens() {
        return citizens;
    }

    @QueryMapping
    public Citizen getCitizenById(@Argument Long id) {
        return citizens.stream()
                .filter(c -> c.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    @QueryMapping
    public List<Citizen> getCitizensByDistrict(@Argument String district) {
        return citizens.stream()
                .filter(c -> c.getDistrict().equalsIgnoreCase(district))
                .collect(Collectors.toList());
    }
}