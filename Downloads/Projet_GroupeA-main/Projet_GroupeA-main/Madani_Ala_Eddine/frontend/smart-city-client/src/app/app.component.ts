import { Component, inject ,ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SmartCityService } from './smart-city.service';
import { FormatTextPipe } from './format-text.pipe'; // IMPORT IMPORTANT

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormatTextPipe, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewChecked{
  title = 'smart-city-client';

  // Injection du service
  private smartCityService = inject(SmartCityService);

  // Données pour l'affichage
  transports: any[] = [];
  tripPlan: any[] = [];
  citizens: any[] = [];
  airQualityList: any[] = [];
  
  // Données pour le formulaire Urgences
  emergencyType: string = '';
  emergencyLocation: string = '';
  emergencyResult: string = '';


  userMessage: string = '';
  chatHistory: { sender: 'user' | 'bot', text: string }[] = [
    { sender: 'bot', text: 'Système initialisé. Je suis connecté aux capteurs de la ville. Posez-moi une question.' }
  ];
  isThinking: boolean = false;

  // Heure temps réel
  currentTime = new Date();

  constructor() {
    // Horloge temps réel
    setInterval(() => this.currentTime = new Date(), 1000);
  }
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  // Auto-scroll vers le bas du chat
  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  scrollToBottom(): void {
    try {
      this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
    } catch(err) { }
  }

  sendMessage() {
    if (!this.userMessage.trim()) return;

    // 1. Ajouter message utilisateur
    const msg = this.userMessage;
    this.chatHistory.push({ sender: 'user', text: msg });
    this.userMessage = '';
    this.isThinking = true;

    // 2. Appel au Backend (Orchestrateur -> Gemini)
    // NB: Il faut ajouter la méthode chatWithAI dans SmartCityService (voir étape 3.4)
    this.smartCityService.chatWithAI(msg).subscribe({
      next: (res: any) => {
        this.chatHistory.push({ sender: 'bot', text: res.response });
        this.isThinking = false;
      },
      error: () => {
        this.chatHistory.push({ sender: 'bot', text: '⚠️ Connexion IA perdue.' });
        this.isThinking = false;
      }
    });
  }
  // --- Méthodes appelées par les boutons ---

  loadTransports() {
    this.smartCityService.getTransports().subscribe({
      next: (data) => this.transports = data,
      error: (err) => console.error('Erreur mobilité:', err)
    });
  }

  loadTripPlan() {
    this.smartCityService.planTrip().subscribe({
      next: (data) => this.tripPlan = data,
      error: (err) => console.error('Erreur orchestrateur:', err)
    });
  }

  sendAlert() {
    if(!this.emergencyType || !this.emergencyLocation) {
      alert("Veuillez remplir les champs");
      return;
    }
    this.emergencyResult = "Envoi en cours...";
    this.smartCityService.declareEmergency(this.emergencyType, this.emergencyLocation).subscribe({
      next: (res) => this.emergencyResult = res,
      error: (err) => this.emergencyResult = "Erreur: " + err.message
    });
  }
  
  loadCitizens() {
      this.smartCityService.getCitizens().subscribe({
          next: (res) => this.citizens = res.data.getAllCitizens,
          error: (err) => console.error("Erreur GraphQL", err)
      })
  }
  checkAir() {
    // On vide la liste avant de charger
    this.airQualityList = []; 
    this.smartCityService.getAirQualityData().subscribe({
      next: (data) => this.airQualityList = data,
      error: () => console.error("Erreur chargement Air Quality")
    });
  }
  
  // Petit helper pour la couleur du badge AQI
  getAqiClass(aqi: number): string {
    if (aqi < 50) return 'aqi-good';
    if (aqi < 100) return 'aqi-moderate';
    return 'aqi-bad';
  }
  getTransportStatusClass(etat: string): string {
    if (!etat) return '';
    etat = etat.toLowerCase();
    
    if (etat.includes('retard')  || etat.includes('perturbation') || etat.includes('embouteillage')) {
      return 'status-warn'; // Orange clignotant
    } else if (etat.includes('annulé') || etat.includes('accident') || etat.includes('panne')) {
      return 'status-critical'; // Rouge fixe
    } else {
      return 'status-ok'; // Vert
    }
  }
  getTransportIcon(type: string): string {
    if (!type) return 'fa-solid fa-bus';
    const t = type.toLowerCase();
    if (t.includes('metro')) return 'fa-solid fa-train-subway';
    if (t.includes('tram')) return 'fa-solid fa-train-tram';
    if (t.includes('taxi')) return 'fa-solid fa-taxi';
    if (t.includes('train')) return 'fa-solid fa-train';
    return 'fa-solid fa-bus';
  }
}
