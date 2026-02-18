import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-generic-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './generic-modal.component.html',
  styleUrls: ['./generic-modal.component.css']
})
export class GenericModalComponent {
  @Input() title: string = 'Form';
  @Input() form!: FormGroup;             
  @Input() submitButtonLabel: string = 'Save';
  @Input() isLoading: boolean = false;

  @Output() submitForm = new EventEmitter<any>();
  @Output() closeModal = new EventEmitter<void>();

  onSubmit() {
    if (this.form.valid) {
      this.submitForm.emit(this.form.value);
    }
  }

  onClose() {
    this.closeModal.emit();
  }
}