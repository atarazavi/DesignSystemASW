import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { E2BannerComponent } from '../../../../../lib/lazyloaded-modules/banner/cms-components/e2-banner/e2-banner.component';

@Component({
  selector: 'app-home',
  imports: [CommonModule, E2BannerComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {
  expandedAccordion: number | null = null;
  
  sampleProducts = [
    {
      id: 1,
      brand: 'KV Tech',
      title: 'Advanced Smartphone Pro',
      currentPrice: 899,
      originalPrice: 1099,
      reviewCount: 124,
      isNew: true,
      onSale: true
    },
    {
      id: 2,
      brand: 'KV Gaming',
      title: 'Gaming Laptop Ultra',
      currentPrice: 1299,
      originalPrice: null,
      reviewCount: 87,
      isNew: false,
      onSale: false
    },
    {
      id: 3,
      brand: 'KV Audio',
      title: 'Wireless Headphones',
      currentPrice: 199,
      originalPrice: 249,
      reviewCount: 203,
      isNew: false,
      onSale: true
    },
    {
      id: 4,
      brand: 'KV Home',
      title: 'Smart Home Hub',
      currentPrice: 149,
      originalPrice: null,
      reviewCount: 56,
      isNew: true,
      onSale: false
    }
  ];

  toggleAccordion(index: number) {
    this.expandedAccordion = this.expandedAccordion === index ? null : index;
  }
}
