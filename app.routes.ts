import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { AboutPage } from './components/about-page/about-page';
import { Orthopedic } from './components/orthopedic/orthopedic'; 
import { Anaesthesiology } from './components/anaesthesiology/anaesthesiology';
import { Jointreplacment } from './components/jointreplacment/jointreplacment';
import { Arthroscopy} from './components/arthroscopy/arthroscopy';
import { Obstetrics} from './components/obstetrics/obstetrics';
import { Neonatology } from './components/neonatology/neonatology';
import { Generalmedicine } from './components/generalmedicine/generalmedicine';
import { Physiotherapy } from './components/physiotherapy/physiotherapy';
import { Contact } from './components/contact/contact';
import { GalleryComponent } from './components/gallery/gallery';



export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: AboutPage },
  { path: 'orthopedic', component: Orthopedic },
  { path: 'anaesthesiology', component:Anaesthesiology},
  { path: 'jointreplacment', component:Jointreplacment},
  { path: 'arthroscopy',component:Arthroscopy},
  { path: 'obstetrics',component:Obstetrics},
  { path: 'neonatology',component:Neonatology},
  { path: 'generalmedicine',component:Generalmedicine},
  { path: 'physiotherapy',component:Physiotherapy},
  { path: 'contact',component:Contact},
  { path: 'gallery',component:GalleryComponent},
  { path: '**', redirectTo: '' },
];

