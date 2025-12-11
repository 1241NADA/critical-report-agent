package com.smartcity.orchestrator.dto;

import lombok.Data;

@Data
public class Transport {
    private Long id;
    private String ligne;
    private String type;
    private String position;
    private String etat;
}