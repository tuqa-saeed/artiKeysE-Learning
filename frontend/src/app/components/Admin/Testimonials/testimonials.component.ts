import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TestimonialService } from '../../../services/testimonial.service';
import { GenericTableComponent } from '../genericTable/genericTable.component';
import { GenericModalComponent } from '../generic-modal/generic-modal.component';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, GenericTableComponent, GenericModalComponent],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']

})
export class TestimonialsComponent implements OnInit {
  dataList: any[] = [];
  testimonialForm!: FormGroup;
  isModalOpen = false;
  isEditMode = false;
  selectedId: number | null = null;
  isLoading = false;

  columns = [
    { key: 'id', label: 'ID' },
    { key: 'image_url', label: 'image', type: 'image' },
    { key: 'name', label: 'Client Name' },
    { key: 'subject', label: 'Subject' },
    { key: 'grade', label: 'Grade/Class' },
    { key: 'is_active', label: 'Status' }
  ];

  constructor(private service: TestimonialService, private fb: FormBuilder) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadData();
  }

  initForm() {
    this.testimonialForm = this.fb.group({
      name: ['', Validators.required],
      subject: ['', Validators.required],
      message: ['', Validators.required],
      grade: [''], 
      term: [''],  
      is_active: [true],
      image: [null] 
    });
  }

  loadData() {
    this.isLoading = true;
    this.service.getAll().subscribe({
      next: (res) => {
        this.dataList = res.data;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  openModal(data: any = null) {
    this.isEditMode = !!data;
    this.selectedId = data ? data.id : null;
    this.isModalOpen = true;
    
    if (data) {
      this.testimonialForm.patchValue(data);
    } else {
      this.testimonialForm.reset({ is_active: true });
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.testimonialForm.patchValue({ image: file });
    }
  }

  handleSave(formValue: any) {
    this.isLoading = true;
    const request = this.isEditMode 
      ? this.service.update(this.selectedId!, formValue)
      : this.service.create(formValue);

    request.subscribe({
      next: () => {
        this.loadData();
        this.closeModal();
      },
      error: () => this.isLoading = false
    });
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      this.service.delete(id).subscribe(() => this.loadData());
    }
  }

  closeModal() {
    this.isModalOpen = false;
    this.isLoading = false;
  }
}