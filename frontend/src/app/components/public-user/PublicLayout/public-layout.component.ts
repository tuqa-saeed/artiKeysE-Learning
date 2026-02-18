
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: '../PublicLayout/public-layout.component.html',
  styleUrls: ['../PublicLayout/public-layout.component.css']
})
export class PublicLayoutComponent {
}