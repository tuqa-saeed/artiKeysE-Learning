import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NewsService } from '../../../services/news.service'; 
import { GenericTableComponent } from '../genericTable/genericTable.component'; 
import { GenericModalComponent } from '../generic-modal/generic-modal.component'; 

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, GenericTableComponent, GenericModalComponent],
  templateUrl: './news.component.html',
  styleUrls: ['../news/news.component.css']
})
export class NewsComponent implements OnInit {
  newsData: any[] = [];
  newsForm: FormGroup;
  isModalOpen = false;
  isEditMode = false;
  currentNewsId: number | null = null;
  isLoading = false;

  columns = [
    { key: 'id', label: 'ID' },
    { key: 'image_url', label: 'Image', type: 'image' }, 
    { key: 'title', label: 'Title' },
    { key: 'publish_date', label: 'Date' },
    { key: 'is_active', label: 'Status' }
  ];

  constructor(private newsService: NewsService, private fb: FormBuilder) {
    this.newsForm = this.fb.group({
      title: ['', Validators.required],
      slug: ['', Validators.required],
      description: ['', Validators.required],
      publish_date: ['', Validators.required],
      is_active: [true],
      image: [null] 
    });
      this.newsForm.get('title')?.valueChanges.subscribe(value => {
    const slug = value
      .toLowerCase()
      .replace(/[^\u0621-\u064A\w ]+/g, '') 
      .replace(/ +/g, '-');
    this.newsForm.get('slug')?.patchValue(slug, { emitEvent: false });
  });
  }
  

  ngOnInit(): void {
    this.loadNews();
  }

  loadNews() {
    this.isLoading = true;
    this.newsService.getAll().subscribe({
      next: (res) => {
        this.newsData = res.data; 
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  openAddModal() {
    this.isEditMode = false;
    this.currentNewsId = null;
    this.newsForm.reset({ is_active: true });
    this.isModalOpen = true;
  }

  openEditModal(news: any) {
    this.isEditMode = true;
    this.currentNewsId = news.id;
    this.newsForm.patchValue({
      title: news.title,
      slug: news.slug,
      description: news.description,
      publish_date: news.publish_date,
      is_active: news.is_active
    });
    this.isModalOpen = true;
  }

  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.newsForm.patchValue({ image: file });
    }
  }

  handleFormSubmit(formData: any) {
    this.isLoading = true;
    const request = this.isEditMode && this.currentNewsId
      ? this.newsService.update(this.currentNewsId, formData)
      : this.newsService.create(formData);

    request.subscribe({
      next: () => {
        this.loadNews();
        this.isModalOpen = false;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  deleteNews(id: number) {
    if (confirm('Are you sure you want to delete this news?')) {
      this.newsService.delete(id).subscribe(() => this.loadNews());
    }
  }
}