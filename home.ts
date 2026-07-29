import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Slider } from '../slider/slider';
import { AboutUs } from '../about-us/about-us';
import { OurServices } from '../services/services';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Slider, AboutUs, OurServices, Contact],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
