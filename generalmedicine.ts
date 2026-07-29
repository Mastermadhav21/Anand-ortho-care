import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

interface Procedure {
  title: string;
  description: string;
  route: string;
}

@Component({
  selector: 'app-generalmedicine',
  imports: [CommonModule,RouterModule],
  templateUrl: './generalmedicine.html',
  styleUrl: './generalmedicine.css',
})
export class Generalmedicine {

  procedures: Procedure[] = [
  {
    title: 'General Health Check-up',
    description:
      'Comprehensive health examinations to assess your overall well-being, identify potential health risks, and promote preventive care.',
    route: '/services/general-health-checkup'
  },
  {
    title: 'Diabetes Management',
    description:
      'Expert diagnosis, treatment, and long-term management of diabetes through personalized care, medication, and lifestyle guidance.',
    route: '/services/diabetes-management'
  },
  {
    title: 'Hypertension Care',
    description:
      'Comprehensive evaluation and treatment of high blood pressure to reduce the risk of heart disease, stroke, and other complications.',
    route: '/services/hypertension-care'
  },
  {
    title: 'Infectious Disease Treatment',
    description:
      'Accurate diagnosis and effective treatment for common infections including viral illnesses, bacterial infections, and seasonal diseases.',
    route: '/services/infectious-disease-treatment'
  },
  {
    title: 'Respiratory Disease Management',
    description:
      'Specialized care for asthma, bronchitis, pneumonia, COPD, and other respiratory conditions with modern treatment approaches.',
    route: '/services/respiratory-disease-management'
  },
  {
    title: 'Digestive Health',
    description:
      'Diagnosis and treatment of gastrointestinal disorders including acidity, gastritis, ulcers, liver conditions, and digestive problems.',
    route: '/services/digestive-health'
  },
  {
    title: 'Preventive Healthcare',
    description:
      'Routine health screenings, vaccinations, lifestyle counselling, and preventive strategies to maintain long-term health and wellness.',
    route: '/services/preventive-healthcare'
  },
  {
    title: 'Chronic Disease Management',
    description:
      'Long-term care and monitoring for chronic medical conditions such as thyroid disorders, arthritis, kidney disease, and heart-related illnesses.',
    route: '/services/chronic-disease-management'
  }
];
}
