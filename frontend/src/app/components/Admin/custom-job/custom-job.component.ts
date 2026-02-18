import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CustomJobService } from '../../../services/custom-job.service';
import { GenericTableComponent } from '../genericTable/genericTable.component';
import { GenericModalComponent } from '../generic-modal/generic-modal.component';

@Component({
  selector: 'app-custom-job',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, GenericTableComponent, GenericModalComponent],
  templateUrl: './custom-job.component.html',
  styleUrls: ['./custom-job.component.css']

})
export class CustomJobComponent implements OnInit {
  jobs: any[] = [];
  jobForm!: FormGroup;
  isModalOpen = false;
  isEditMode = false;
  currentJobId: number | null = null;
  loading = false;

  columns = [
    { key: 'id', label: 'ID' },
    { key: 'title', label: 'Job Title' },
    { key: 'is_active', label: 'Is Active' },
  ];

  constructor(private fb: FormBuilder, private jobService: CustomJobService) {
    this.initForm();
  }

  ngOnInit() {
    this.loadJobs();
  }

  initForm() {
    this.jobForm = this.fb.group({
    title: ['', [Validators.required]],
    is_active: [true], 
    status: [true],
     
    });
  }

  loadJobs() {
    this.loading = true;
    this.jobService.getAll().subscribe({
      next: (res) => {
        this.jobs = res.data; 
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  openAddModal() {
  this.isEditMode = false;
  this.currentJobId = null;
  this.jobForm.reset({
    is_active: true 
  });
  this.isModalOpen = true;
}

openEditModal(job: any) {
  this.isEditMode = true;
  this.currentJobId = job.id;
  this.jobForm.patchValue({
    title: job.title,
    is_active: job.is_active,
  });
  
  this.isModalOpen = true;
}

  handleFormSubmit(formData: any) {
    this.loading = true;
    if (this.isEditMode && this.currentJobId) {
      this.jobService.update(this.currentJobId, formData).subscribe(() => this.onSuccess());
    } else {
      this.jobService.create(formData).subscribe(() => this.onSuccess());
    }
  }

  onSuccess() {
    this.loadJobs();
    this.isModalOpen = false;
    this.loading = false;
  }

  handleDelete(id: number) {
    if (confirm('Are you sure?')) {
      this.jobService.delete(id).subscribe(() => this.loadJobs());
    }
  }
}