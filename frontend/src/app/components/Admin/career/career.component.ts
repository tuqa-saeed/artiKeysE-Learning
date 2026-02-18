import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { SafeUrlPipe } from './safe-url.pipe';
import { CareerService } from '../../../services/career.service'; 
import { MajorService } from '../../../services/major.service'; 
import { CustomJobService } from '../../../services/custom-job.service'; 
import { CommonModule } from '@angular/common';
import { GenericTableComponent } from '../../Admin/genericTable/genericTable.component';
import { GenericModalComponent } from '../../Admin/generic-modal/generic-modal.component';

@Component({
  selector: 'app-career-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, GenericTableComponent, GenericModalComponent, SafeUrlPipe],
  templateUrl: './career.component.html',
  styleUrls: ['./career.component.css']
})
export class CareerFormComponent implements OnInit {
  
  dataList: any[] = []; 
  columns = [
    { key: 'full_name', label: 'Full Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'experience_years', label: 'Experience' },
    { key: 'job.title', label: 'Job' }, 
    { key: 'major.name', label: 'Major' },
    { key: 'status', label: 'Status' },
    { 
      key: 'cv_url', 
      label: 'Actions', 
      type: 'action_buttons' 
    }
  ];
        
  isModalOpen = false;
  selectedSubmission: any = null;
  statusForm!: FormGroup;

  careerForm!: FormGroup;
  jobs: any[] = []; 
  majors: any[] = []; 
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private careerService: CareerService, 
    private majorService: MajorService,
    private jobService: CustomJobService 
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.initStatusForm(); 
    this.loadData();
    this.loadDropdownData(); 
  }

 loadDropdownData() {
  this.jobService.getAll().subscribe({
    next: (res: any) => {
      this.jobs = res.data || res; 
      
      this.jobs = this.jobs.filter((job: any) => job.is_active == 1 || job.is_active == true);
      
      console.log('Jobs loaded successfully:', this.jobs);
    },
    error: (err) => {
      console.error('Check your API route, it still says 404!', err);
    }
  });
}
  initForm() {
    this.careerForm = this.fb.group({
      full_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      experience_years: ['', Validators.required],
      job_id: ['', Validators.required],
      major_id: ['', Validators.required],
      cv_file: [null, Validators.required]
    });
  }

  initStatusForm() {
    this.statusForm = this.fb.group({
      status: ['', Validators.required]
    });
  }

  loadData() {
    this.isLoading = true;
    this.careerService.getAll().subscribe({
      next: (res: any) => {
        this.dataList = res.data; 
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  openStatusModal(item: any) {
    this.selectedSubmission = item;
    this.statusForm.patchValue({ status: item.status });
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedSubmission = null;
  }

  updateStatus() {
    if (this.statusForm.invalid || !this.selectedSubmission) return;

    this.isLoading = true;
    const updatedData = {
      full_name: this.selectedSubmission.full_name,
      email: this.selectedSubmission.email,
      phone: this.selectedSubmission.phone,
      experience_years: this.selectedSubmission.experience_years,
      job_id: this.selectedSubmission.job?.id,
      major_id: this.selectedSubmission.major?.id,
      status: this.statusForm.value.status 
    };

    this.careerService.update(this.selectedSubmission.id, updatedData).subscribe({
      next: () => {
        this.loadData();
        this.closeModal();
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Check these errors:', err?.error?.errors || err);
        this.isLoading = false;
      }
    });
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this submission?')) {
      this.careerService.delete(id).subscribe(() => {
        this.loadData();
      });
    }
  }

  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.careerForm.patchValue({ cv_file: file });
    }
  }

  submit() {
    if (this.careerForm.invalid) {
      this.careerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const formData = new FormData();
    Object.keys(this.careerForm.controls).forEach(key => {
      const value = this.careerForm.get(key)?.value;
      if (value !== null) formData.append(key, value);
    });

    this.careerService.create(formData).subscribe({
      next: () => {
        alert('تم تقديم الطلب بنجاح!');
        this.careerForm.reset();
        this.loadData(); 
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }
}