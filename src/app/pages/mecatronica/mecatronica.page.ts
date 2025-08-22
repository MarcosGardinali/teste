import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonAvatar, IonImg, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-mecatronica',
  templateUrl: './mecatronica.page.html',
  styleUrls: ['./mecatronica.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonAvatar, IonImg, IonButton]
})
export class MecatronicaPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
