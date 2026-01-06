import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-plp',
  imports: [CommonModule],
  templateUrl: './plp.html',
  styleUrl: './plp.scss'
})
export class PlpComponent {
  viewMode: 'grid' | 'list' = 'grid';
  expandedFilter: number | null = null;
  currentPage = 1;
  totalPages = 3;
  
  products = [
    {
      id: 1,
      brand: 'KV Tech',
      title: 'Advanced Smartphone Pro Max',
      description: 'Latest flagship smartphone with cutting-edge features and premium design.',
      currentPrice: 899,
      originalPrice: 1099,
      rating: 4.5,
      reviewCount: 124,
      icon: '📱',
      isNew: true,
      onSale: true,
      isPopular: true,
      inWishlist: false
    },
    {
      id: 2,
      brand: 'KV Gaming',
      title: 'Ultra Gaming Laptop RTX',
      description: 'High-performance gaming laptop with RTX graphics and fast SSD.',
      currentPrice: 1299,
      originalPrice: null,
      rating: 4.8,
      reviewCount: 87,
      icon: '💻',
      isNew: false,
      onSale: false,
      isPopular: true,
      inWishlist: true
    },
    {
      id: 3,
      brand: 'KV Audio',
      title: 'Wireless Noise-Cancelling Headphones',
      description: 'Premium wireless headphones with active noise cancellation.',
      currentPrice: 199,
      originalPrice: 249,
      rating: 4.3,
      reviewCount: 203,
      icon: '🎧',
      isNew: false,
      onSale: true,
      isPopular: false,
      inWishlist: false
    },
    {
      id: 4,
      brand: 'KV Home',
      title: 'Smart Home Hub Controller',
      description: 'Central hub for controlling all your smart home devices.',
      currentPrice: 149,
      originalPrice: null,
      rating: 4.1,
      reviewCount: 56,
      icon: '🏠',
      isNew: true,
      onSale: false,
      isPopular: false,
      inWishlist: false
    },
    {
      id: 5,
      brand: 'KV Fitness',
      title: 'Smart Fitness Tracker Watch',
      description: 'Advanced fitness tracking with heart rate monitor and GPS.',
      currentPrice: 279,
      originalPrice: 329,
      rating: 4.6,
      reviewCount: 189,
      icon: '⌚',
      isNew: true,
      onSale: true,
      isPopular: true,
      inWishlist: true
    },
    {
      id: 6,
      brand: 'KV Camera',
      title: 'Professional DSLR Camera',
      description: 'High-resolution DSLR camera for professional photography.',
      currentPrice: 899,
      originalPrice: null,
      rating: 4.7,
      reviewCount: 45,
      icon: '📷',
      isNew: false,
      onSale: false,
      isPopular: false,
      inWishlist: false
    }
  ];

  setViewMode(mode: 'grid' | 'list') {
    this.viewMode = mode;
  }

  toggleFilterAccordion(index: number) {
    this.expandedFilter = this.expandedFilter === index ? null : index;
  }

  onSortChange(event: any) {
    const sortBy = event.target.value;
    // Implement sorting logic here
    console.log('Sorting by:', sortBy);
  }

  getStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) {
      stars += '☆';
    }
    stars += '☆'.repeat(5 - Math.ceil(rating));
    return stars;
  }
}
