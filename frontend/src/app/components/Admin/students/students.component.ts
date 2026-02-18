import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { StudentService } from '../../../services/student.service';
import { AcademicLevelService } from '../../../services/academic-level.service';
import { GenericTableComponent } from '../genericTable/genericTable.component';
import { GenericModalComponent } from '../generic-modal/generic-modal.component';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, GenericTableComponent, GenericModalComponent],
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']

})
export class StudentsComponent implements OnInit {
  dataList: any[] = [];
  academicLevels: any[] = []; 
  studentForm!: FormGroup;
  isModalOpen = false;
  isEditMode = false;
  selectedId: number | null = null;
  isLoading = false;

  columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Student Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'academic_level.name', label: 'Level' }
];

  constructor(
    private service: StudentService,
    private academicService: AcademicLevelService,
    private fb: FormBuilder
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadData();
    this.loadAcademicLevels();
  }

  initForm() {
 this.studentForm = this.fb.group({
  name: ['', Validators.required],
  email: ['', [Validators.required, Validators.email]],
  password: ['', [Validators.required, Validators.minLength(6)]], 
  phone: ['', Validators.required], 
  academic_level_id: ['', Validators.required],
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

  loadAcademicLevels() {
    this.academicService.getAll().subscribe(res => this.academicLevels = res.data);
  }

    openModal(data: any = null) {
    this.isEditMode = !!data;
    this.initForm();
    this.selectedId = data ? data.id : null;
    this.isModalOpen = true;
    
    if (data) {
      this.studentForm.patchValue({
        name: data.name,
        email: data.email,
        academic_level_id: data.academic_level_id,
        is_active: data.is_active
      });
    } else {
      this.studentForm.reset({ is_active: true });
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.studentForm.patchValue({ image: file });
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
    if (confirm('Delete student record?')) {
      this.service.delete(id).subscribe(() => this.loadData());
    }
  }

  closeModal() {
    this.isModalOpen = false;
    this.studentForm.reset();
  }
}