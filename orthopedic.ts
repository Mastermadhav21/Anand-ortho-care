import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Procedure {
  title: string;
  description: string;
  route: string;
}

@Component({
  selector: 'app-orthopedic',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './orthopedic.html',
  styleUrls: ['./orthopedic.css']
})
export class Orthopedic {

  procedures: Procedure[] = [
    {
      title: 'Joint Replacement Surgery',
      description:
        'Advanced hip, knee, and shoulder replacement procedures using modern surgical techniques for pain relief and improved mobility.',
      route: '/services/joint-replacement'
    },
    {
      title: 'Arthroscopic Surgery',
      description:
        'Minimally invasive keyhole surgery for diagnosing and treating sports injuries, ligament tears, and joint disorders.',
      route: '/services/arthroscopy'
    },
    {
      title: 'Fracture & Trauma Care',
      description:
        'Expert treatment for simple and complex fractures with advanced fixation techniques and rehabilitation.',
      route: '/services/fracture-trauma'
    },
    {
      title: 'Sports Injury Management',
      description:
        'Comprehensive care for ligament injuries, tendon tears, muscle strains, and sports-related orthopedic conditions.',
      route: '/services/sports-injury'
    },
    {
      title: 'Spine Care',
      description:
        'Diagnosis and treatment of neck pain, back pain, slipped discs, spinal deformities, and degenerative spine disorders.',
      route: '/services/spine-care'
    },
    {
      title: 'Arthritis Treatment',
      description:
        'Comprehensive management of osteoarthritis, rheumatoid arthritis, and other joint disorders with medical and surgical options.',
      route: '/services/arthritis'
    },
    {
      title: 'Pediatric Orthopedics',
      description:
        'Specialized orthopedic care for children with congenital deformities, fractures, growth disorders, and sports injuries.',
      route: '/services/pediatric-orthopedics'
    },
    {
      title: 'Physiotherapy & Rehabilitation',
      description:
        'Personalized rehabilitation programs to restore strength, flexibility, balance, and mobility after surgery or injury.',
      route: '/services/rehabilitation'
    }
  ];

}