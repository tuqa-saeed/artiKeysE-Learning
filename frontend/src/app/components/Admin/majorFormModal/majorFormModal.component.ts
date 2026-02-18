import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-major-form-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './majorFormModal.component.html',
  styleUrls: ['./majorFormModal.component.css']
})
export class MajorFormModalComponent implements OnChanges {

  @Input() isOpen: boolean = false;
  @Input() major: any = null; 

  @Output() save = new EventEmitter<any>();
  @Output() close = new EventEmitter<void>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      is_active: [true]
    });
  }

  ngOnChanges() {
    if (this.major) {
      this.form.patchValue(this.major);
    } else {
      this.form.reset({ is_active: true });
    }
  }

  submit() {
    if (this.form.valid) {
      this.save.emit(this.form.value);
    }
  }

  onClose() {
    this.close.emit();
  }
}