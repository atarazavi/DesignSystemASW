import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { E2BannerComponent } from '../../../../../lib/lazyloaded-modules/banner/cms-components/e2-banner/e2-banner.component';

@Component({
  selector: 'app-home',
  imports: [CommonModule, E2BannerComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  expandedAccordion: number | null = null;
  
  sampleProducts = [
    {
      id: 1,
      brand: 'EE Tech',
      title: 'Professional Electronics Kit',
      currentPrice: 599,
      originalPrice: 799,
      reviewCount: 89,
      isNew: true,
      onSale: true
    },
    {
      id: 2,
      brand: 'EE Solutions',
      title: 'Industrial Equipment Bundle',
      currentPrice: 2499,
      originalPrice: null,
      reviewCount: 156,
      isPopular: true
    },
    {
      id: 3,
      brand: 'EE Components',
      title: 'Electronic Testing Device',
      currentPrice: 349,
      originalPrice: 449,
      reviewCount: 67,
      onSale: true
    },
    {
      id: 4,
      brand: 'EE Power',
      title: 'High-Efficiency Power Supply',
      currentPrice: 189,
      originalPrice: null,
      reviewCount: 203,
      isPopular: true
    }
  ];

  toggleAccordion(index: number) {
    this.expandedAccordion = this.expandedAccordion === index ? null : index;
  }
}
