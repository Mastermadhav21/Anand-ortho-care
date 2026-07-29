import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';


interface Procedure {
  title: string;
  description: string;
  route: string;
}

@Component({
  selector: 'app-anaesthesiology',
  imports: [CommonModule,RouterModule],
  templateUrl: './anaesthesiology.html',
  styleUrl: './anaesthesiology.css',
})
export class Anaesthesiology {

  procedures: Procedure[] = [
  {
    title: 'General Anaesthesia',
    description:
      'Safe and effective anaesthesia for major surgical procedures, ensuring complete comfort and continuous monitoring throughout surgery.',
    route: '/services/general-anaesthesia'
  },
  {
    title: 'Regional Anaesthesia',
    description:
      'Targeted pain relief techniques including spinal, epidural, and nerve blocks for various surgical procedures.',
    route: '/services/regional-anaesthesia'
  },
  {
    title: 'Spinal & Epidural Anaesthesia',
    description:
      'Advanced spinal and epidural anaesthesia techniques commonly used for orthopaedic, obstetric, and lower abdominal surgeries.',
    route: '/services/spinal-epidural-anaesthesia'
  },
  {
    title: 'Labour Analgesia (Painless Delivery)',
    description:
      'Modern epidural analgesia to provide effective pain relief during labour while ensuring the safety of both mother and baby.',
    route: '/services/labour-analgesia'
  },
  {
    title: 'Pre-Anaesthetic Evaluation',
    description:
      'Comprehensive pre-operative assessment to evaluate medical history, minimize risks, and develop a personalized anaesthesia plan.',
    route: '/services/pre-anaesthetic-evaluation'
  },
  {
    title: 'Critical Care & ICU Support',
    description:
      'Specialized intensive care management for critically ill patients requiring advanced monitoring, ventilation, and life support.',
    route: '/services/critical-care'
  },
  {
    title: 'Pain Management',
    description:
      'Diagnosis and treatment of acute and chronic pain using medications, nerve blocks, and advanced interventional pain management techniques.',
    route: '/services/pain-management'
  },
  {
    title: 'Sedation Services',
    description:
      'Safe conscious and deep sedation for diagnostic procedures, endoscopy, and minor surgical interventions with continuous monitoring.',
    route: '/services/sedation-services'
  }
];
}
