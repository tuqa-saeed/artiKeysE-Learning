import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from './base.service'; 

@Injectable({
  providedIn: 'root'
})
export class CustomJobService extends BaseService<any> {
  constructor(http: HttpClient) {
    super(http, 'custom-jobs');
  }
}