import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-generic-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: '../genericTable/genericTable.component.html',
  styleUrls: ['./genericTable.component.css']
})
export class GenericTableComponent {
  @Input() columns: { key: string, label: string, type?: string }[] = [];
  @Input() data: any[] = [];
  @Input() isLoading: boolean = false;

  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<number>();
  @Output() view = new EventEmitter<any>();

  
  resolveFieldData(item: any, key: string) {
    return key.split('.').reduce((prev, curr) => prev ? prev[curr] : null, item);
  }
}