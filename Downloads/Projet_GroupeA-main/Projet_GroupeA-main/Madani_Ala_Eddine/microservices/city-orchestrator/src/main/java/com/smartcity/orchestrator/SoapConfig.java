package com.smartcity.orchestrator;

import com.smartcity.orchestrator.AirQualityClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.oxm.jaxb.Jaxb2Marshaller;

@Configuration
public class SoapConfig {

    @Bean
    public Jaxb2Marshaller marshaller() {
        Jaxb2Marshaller marshaller = new Jaxb2Marshaller();
        // Doit correspondre au package défini dans le pom.xml du plugin jaxb2
        marshaller.setContextPath("com.smartcity.orchestrator.stubs.air");
        return marshaller;
    }

    @Bean
    public AirQualityClient airQualityClient(Jaxb2Marshaller marshaller) {
        AirQualityClient client = new AirQualityClient();
        
        // L'URL du service SOAP dans DOCKER (nom du conteneur)
        client.setDefaultUri("http://air-quality-service:8082/ws");
        
        client.setMarshaller(marshaller);
        client.setUnmarshaller(marshaller);
        return client;
    }
}