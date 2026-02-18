import { Routes } from '@angular/router';
import { LoginComponent } from './components/Admin/Admin-login/login.component';
import { HomeComponent } from './components/public-user/Home/home.component';
import { PublicLayoutComponent } from './components/public-user/PublicLayout/public-layout.component';
import { ContactUsComponent } from './components/public-user/Contact-us/contact-us.component';
export const routes: Routes = [
  { path: '', component: LoginComponent },

  {
    // Admin Routes

    path: 'admin',
    loadChildren: () => import('./admin.routes').then(m => m.ADMIN_ROUTES)
  },

  // Public Routes
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'contact', component: ContactUsComponent },
    ]
  },

  // Not found
  { path: '**', redirectTo: '' }
];