import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SmartCityService {
  // Nouvelle syntaxe Angular 17 pour injecter HttpClient
  private http = inject(HttpClient);
  
  // L'adresse de votre Gateway Docker
  private readonly GATEWAY_URL = 'http://localhost:8080';

  constructor() { }

  // 1. Appel REST (Mobilité)
  getTransports(): Observable<any[]> {
    return this.http.get<any[]>(`${this.GATEWAY_URL}/api/transports`);
  }

  // 2. Appel Orchestrateur (Scenario Métier)
  planTrip(): Observable<any[]> {
    return this.http.get<any[]>(`${this.GATEWAY_URL}/api/orchestrator/plan-trip`);
  }

  // 3. Appel gRPC (via l'Orchestrateur)
  declareEmergency(type: string, location: string): Observable<string> {
    // L'orchestrateur attend des Query Params (?type=...&location=...)
    // responseType: 'text' est important car l'orchestrateur renvoie une String simple, pas du JSON
    return this.http.post(
      `${this.GATEWAY_URL}/api/orchestrator/emergency?type=${type}&location=${location}&description=AngularApp`,
      {}, 
      { responseType: 'text' }
    );
  }

 getAirQualityData(): Observable<any[]> {
    return this.http.get<any[]>(`${this.GATEWAY_URL}/api/orchestrator/air-quality`);
  }
  // 4. (Bonus) Appel GraphQL (Citoyens)
  // GraphQL utilise toujours POST et envoie une requête JSON
  getCitizens(): Observable<any> {
    const query = `
      query {
        getAllCitizens {
          name
          district
          email
        }
      }
    `;
    return this.http.post(`${this.GATEWAY_URL}/graphql`, { query: query });
  }
  // 5. Appel Chatbot IA
  chatWithAI(message: string): Observable<any> {
    return this.http.post(`${this.GATEWAY_URL}/api/orchestrator/chat`, { message: message });
  }
  
}