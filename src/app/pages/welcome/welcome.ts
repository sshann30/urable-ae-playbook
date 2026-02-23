
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [MatIconModule, IonicModule],
  templateUrl: './welcome.html',
  styleUrls: ['./welcome.css'],
})
export class Welcome {}
