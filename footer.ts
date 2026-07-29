import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Orthopedic } from '../orthopedic/orthopedic';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {

  protected readonly quickLinks = [
    { name: 'Home', link: '/' },
    { name: 'About Us', link: '/about' },
    { name: 'Services', link: '/services' },
    { name: 'Contact Us', link: '/contact' },
    { path: 'orthopedic', component: Orthopedic },
  ];

  // Replace your old services array with this
  protected readonly services = [
    {
      name: 'Orthopedics',
      link: '/components/orthopedic/orthopedic'
    },
  ];

}