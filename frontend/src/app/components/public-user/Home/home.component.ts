import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsService } from '../../../services/news.service'; 
import { TestimonialService } from '../../../services/testimonial.service';
import { AcademicLevelService } from '../../../services/academic-level.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: '../Home/home.component.html',
  styleUrls: ['../Home/home.component.css']
})
export class HomeComponent implements OnInit {
  latestNews: any[] = [];
  isLoading: boolean = true;
  testimonials: any[] = []; 
  isLoadingTestimonials: boolean = true;
  academicLevels: any[] = [];
  constructor(
    private newsService: NewsService,
    private testimonialsService: TestimonialService,
    private academicService: AcademicLevelService
  ) 
  {}

  ngOnInit(): void {
    this.fetchNews();
    this.fetchTestimonials();
    this.fetchAcademicLevels();
  }
  partners = [
    { name: 'partner', logo_url: 'assets/partners.jpg' },
    { name: 'partner', logo_url: 'assets/partners.jpg' },
    { name: 'partner', logo_url: 'assets/partners.jpg' },
    { name: 'partner', logo_url: 'assets/partners.jpg' },
    { name: 'partner', logo_url: 'assets/partners.jpg' },
    { name: 'partner', logo_url: 'assets/partners.jpg' }

  ];

  fetchNews(): void {
    this.newsService.getAll().subscribe({
      next: (res) => {
        
        this.latestNews = res.data.slice(0, 3); 
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching news:', err);
        this.isLoading = false;
      }
    });
  }
  fetchTestimonials(): void {
    this.testimonialsService.getAll().subscribe({
      next: (res) => {
        
        this.testimonials = res.data;
        this.isLoadingTestimonials = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.isLoadingTestimonials = false;
      }
    });
  }
  fetchAcademicLevels(): void {
  this.academicService.getAll().subscribe(res => {
    this.academicLevels = res.data;
  });
  }

}