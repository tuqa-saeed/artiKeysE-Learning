import { Routes } from '@angular/router';
import { AdminLayoutComponent } from '../../src/app/layouts/admin-layout/admin-layout.component';
import { DashboardHomeComponent } from '../../src/app/components/Admin/Dashboard-home/dashboard-home.component';
import { MajorsComponent } from '../../src/app/components/Admin/majors/majors.component';
import { NewsComponent } from '../../src/app/components/Admin/news/news.component';
import { AcademicLevelsComponent } from '../../src/app/components/Admin/academic-levels/academic-levels.component';
import { StudentsComponent } from '../../src/app/components/Admin/students/students.component';
import { TestimonialsComponent } from '../../src/app/components/Admin/Testimonials/testimonials.component';
import { authGuard } from '../../src/app/guards/auth.guard';
import { CareerFormComponent } from './components/Admin/career/career.component';
import { CustomJobComponent } from './components/Admin/custom-job/custom-job.component';
export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardHomeComponent },
      { path: 'majors', component: MajorsComponent },
      { path: 'news', component: NewsComponent },
      { path: 'academic-levels', component: AcademicLevelsComponent },
      { path: 'students', component: StudentsComponent },
      { path: 'testimonials', component: TestimonialsComponent },
      { path: 'career-submissions', component: CareerFormComponent },
      { path: 'custom-jobs', component: CustomJobComponent }


    ]
  }
];