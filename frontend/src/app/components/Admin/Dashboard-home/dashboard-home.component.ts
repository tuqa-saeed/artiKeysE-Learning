import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../../services/dashboard.service';

@Component({
  selector: 'app-dashboard-home',
  templateUrl: '../Dashboard-home/dashboard-home.component.html',
  styleUrls: ['../Dashboard-home/dashboard-home.component.css']
})
export class DashboardHomeComponent implements OnInit {

  stats = {
    students_count: 0,
    majors_count: 0,
    news_count: 0,
    submissions_count: 0
  };

  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats() {
    this.dashboardService.getStats().subscribe({
      next: (res) => this.stats = res,
      error: (err) => console.error('Failed to load statistics', err)
    });
  }
}