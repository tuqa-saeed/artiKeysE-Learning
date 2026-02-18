import { Component, OnInit } from '@angular/core';
import { MajorService } from '../../../services/major.service';
import { GenericTableComponent } from '../genericTable/genericTable.component';
import { MajorFormModalComponent } from '../majorFormModal/majorFormModal.component';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-majors',
  standalone: true,
imports: [CommonModule, GenericTableComponent, MajorFormModalComponent], 
 templateUrl: '../majors/majors.component.html',
  styleUrls: ['../majors/majors.component.css']
})
export class MajorsComponent implements OnInit {

  columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Major Name' },
  ];

  majorsData: any[] = [];
  isLoading = false;

  isModalOpen = false;
  selectedMajor: any = null;

  constructor(private majorService: MajorService) {}

  ngOnInit() {
    this.loadMajors();
  }

  loadMajors() {
    this.isLoading = true;
    this.majorService.getAll().subscribe({
      next: (res) => {
        this.majorsData = res.data;
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }

  openCreate() {
    this.selectedMajor = null;
    this.isModalOpen = true;
  }

  onEdit(major: any) {
    this.selectedMajor = major;
    this.isModalOpen = true;
  }

  onSave(data: any) {
    const action = this.selectedMajor
      ? this.majorService.update(this.selectedMajor.id, data)
      : this.majorService.create(data);

    action.subscribe(() => {
      this.isModalOpen = false;
      this.loadMajors();
    });
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this major?')) {
      this.majorService.delete(id).subscribe(() => this.loadMajors());
    }
  }
}