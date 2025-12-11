package com.enicar.citizenservice;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Citizen {
    private Long id;
    private String name;
    private String email;
    private String district;
    private Integer age;
    
}