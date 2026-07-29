import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-page.html',
  styleUrl: './about-page.css',
})
export class AboutPage {
  protected readonly team = [
    {
      name: 'DR.Vikas Anand',
      role: 'Consultant Orthopaedic Surgeon Anand Hospital , Dhanbad',
      experience: '15+ Years Experience',
      image: 'assets/images/dr.jpg',
      bio: 'Lead specialist in complex trauma surgeries, total joint replacement arthroplasty, and bone deformity corrections.'
    },
    
  ];

  protected readonly techList = [
    {
      title: 'AI Scan Analysis Suite',
      desc: 'Integrates real-time diagnostic models for automated tissue tearing and hairline fracture assessments.',
      icon: 'bi bi-cpu'
    },
    {
      title: 'Modular Operation Theater',
      desc: 'Surgical suites incorporating ultra-clean laminair air flow systems and advanced diagnostics scopes.',
      icon: 'bi bi-hospital'
    },
    {
      title: 'Digital Physical Rehab',
      desc: 'Dedicated physical therapy wing fitted with biofeedback sensors and specialized recovery training aids.',
      icon: 'bi bi-heart-pulse-fill'
    }
  ];

  protected readonly testimonials = [
    {
      name: 'Elizabeth Adams',
      issue: 'Knee Arthroplasty Patient',
      text: 'Thanks to Dr. Aanand, I am walking pain-free for the first time in years. The care at Max Plaza was supportive and highly professional.',
      stars: 5
    },
    {
      name: 'Robert Harris',
      issue: 'ACL Repair Patient',
      text: 'Dr. Sarah Jenkins completed my arthroscopic surgery and the physiotherapy wing helped me rebuild my leg strength ahead of schedule.',
      stars: 5
    }
  ];
}
