package com.smartcity.orchestrator;

import com.smartcity.orchestrator.stubs.air.GetAirQualityRequest;
import com.smartcity.orchestrator.stubs.air.GetAirQualityResponse;
import org.springframework.ws.client.core.support.WebServiceGatewaySupport;
import org.springframework.ws.soap.client.core.SoapActionCallback;

public class AirQualityClient extends WebServiceGatewaySupport {

    public GetAirQualityResponse getAirQuality(String zone) {
        GetAirQualityRequest request = new GetAirQualityRequest();
        request.setZone(zone);

        // Appel au service SOAP distant
        // Le SoapActionCallback est souvent vide si l'action n'est pas stricte dans le WSDL
        GetAirQualityResponse response = (GetAirQualityResponse) getWebServiceTemplate()
                .marshalSendAndReceive(request);

        return response;
    }
}