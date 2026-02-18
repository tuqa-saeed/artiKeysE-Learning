import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AcademicLevelService } from '../../../services/academic-level.service';
import { GenericTableComponent } from '../../Admin/genericTable/genericTable.component';
import { GenericModalComponent } from '../../Admin/generic-modal/generic-modal.component';

@Component({
  selector: 'app-academic-levels',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, GenericTableComponent, GenericModalComponent],
  templateUrl: './academic-levels.component.html',
  styleUrls: ['./academic-levels.component.css']

})
export class AcademicLevelsComponent implements OnInit {
  dataList: any[] = [];
  levelForm!: FormGroup;
  isModalOpen = false;
  isEditMode = false;
  selectedId: number | null = null;
  isLoading = false;

 
  columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Level Name' },
  { key: 'description', label: 'Description' },
  /*{ key: 'students_count', label: 'Students Count' },*/
  { key: 'image_url', label: 'Image', type: 'image' }
    
];

  constructor(private service: AcademicLevelService, private fb: FormBuilder) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadData();
  }

  initForm() {
    this.levelForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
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
      this.levelForm.patchValue({
        name: data.name,
        description: data.description,
        is_active: data.is_active
      });
    } else {
      this.levelForm.reset({ is_active: true });
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.levelForm.patchValue({ image: file });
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
    if (confirm('Are you sure you want to delete this level?')) {
      this.service.delete(id).subscribe(() => this.loadData());
    }
  }

  closeModal() {
    this.isModalOpen = false;
    this.levelForm.reset();
  }
}