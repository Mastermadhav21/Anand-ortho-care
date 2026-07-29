import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class OurServices {
  protected readonly services = [
    {
      title: 'Orthopedic',
      icon: 'bi bi-activity',
      desc: 'Expert treatment for fractures, joint conditions, and skeletal deformities to restore bone and muscle health.',
      colorPreset: 'accent-red'
    },
    {
      title: 'Joint Replacement',
      icon: 'bi bi-layers-half',
      desc: 'Advanced hip, knee, and shoulder arthroplasty procedures focused on resolving chronic pain and joint wear.',
      colorPreset: 'accent-blue'
    },
    {
      title: 'Arthroscopy',
      icon: 'bi bi-camera-video',
      desc: 'Minimally invasive keyhole joint surgery utilizing advanced cameras for rapid tissue recovery and minimal scarring.',
      colorPreset: 'accent-green'
    },
    {
      title: 'Obstetrics & Gynaecology',
      icon: 'bi bi-gender-female',
      desc: 'Comprehensive maternity support, prenatal counseling, gynecological health, and women’s wellness care.',
      colorPreset: 'accent-pink'
    },
   
  ];
}
