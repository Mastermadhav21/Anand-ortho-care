import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './slider.html',
  styleUrl: './slider.css',
})
export class Slider {
  protected readonly slides = [
    {
      image: 'assets/images/r1.jpg',
      title: 'Expert Orthopedic Joint Care & Recovery',
      subtitle: 'Restoring mobility and improving your quality of life through advanced, patient-centric surgical and therapeutic treatments.',
      badge: 'Joint Replacement & Care',
      actionText: 'Explore Services',
      actionLink: '#services'
    },
    {
      image: 'assets/images/r2.jpg',
      title: 'Precision AI-Powered Diagnostics',
      subtitle: 'Rapid diagnostic analysis utilizing advanced AI-imaging interpretation models for MRIs, CTs, and Digital X-rays.',
      badge: 'AI Diagnostics Hub',
      actionText: 'Analyze Scans',
      actionLink: '#diagnostics'
    }
  ];
}
