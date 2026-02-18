import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class CareerService extends BaseService<any> {
  constructor(http: HttpClient) {
    super(http, 'career-submissions');
  }
getAllJobs() {
    return this.http.get<any>(`${this.baseUrl}/custom-jobs`); 
  }
  downloadCv(id: number) {
    return this.http.get(`${this.baseUrl}/career-submissions/${id}/download`, {
      responseType: 'blob'
    }).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cv-${id}.pdf`;
      a.click();
    });
  }
}

