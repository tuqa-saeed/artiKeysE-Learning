// contact-us.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CareerService } from '../../../services/career.service'; 
import { MajorService } from '../../../services/major.service';
import { CommonModule } from '@angular/common'; 
import { ReactiveFormsModule } from '@angular/forms'; 
@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule 
  ],
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent implements OnInit {
  careerForm!: FormGroup;
  jobs: any[] = [];
  majors: any[] = [];
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private careerService: CareerService,
    private majorService: MajorService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadInitialData();
  }

  initForm() {
    this.careerForm = this.fb.group({
      full_name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      experience_years: ['', Validators.required],
      job_id: ['', Validators.required],
      major_id: ['', Validators.required],
      cv_file: [null, Validators.required] 
    });
  }

  loadInitialData() {
  this.careerService.getAllJobs().subscribe(res => {
    this.jobs = res.data; 
  });
  
  this.majorService.getAll().subscribe(res => {
    this.majors = res.data;
  });
}

  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.careerForm.patchValue({ cv_file: file });
      this.careerForm.get('cv_file')?.updateValueAndValidity();
    }
  }

 submit() {
  if (this.careerForm.invalid) {
    this.careerForm.markAllAsTouched();
    return;
  }

  this.isLoading = true;
  const formData = new FormData();

  formData.append('full_name', this.careerForm.get('full_name')?.value);
  formData.append('email', this.careerForm.get('email')?.value);
  formData.append('phone', this.careerForm.get('phone')?.value);
  formData.append('experience_years', this.careerForm.get('experience_years')?.value);
  formData.append('job_id', this.careerForm.get('job_id')?.value);
  formData.append('major_id', this.careerForm.get('major_id')?.value);
  
  const fileSource = this.careerForm.get('cv_file')?.value;
  if (fileSource) {
    formData.append('cv_file', fileSource, fileSource.name);
  }

  this.careerService.create(formData).subscribe({
    next: () => {
      //alert('Your application has been submitted successfully!');
      this.isLoading = false;
    },
    error: (err) => {
      console.error('Error:', err);
      this.isLoading = false;
    }
  });
}
}