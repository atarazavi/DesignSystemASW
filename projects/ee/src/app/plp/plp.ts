import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-plp',
  imports: [CommonModule],
  templateUrl: './plp.html',
  styleUrl: './plp.scss'
})
export class Plp {
  viewMode: 'grid' | 'list' = 'grid';
  expandedFilter: number | null = null;
  currentPage = 1;
  totalPages = 3;
  
  products = [
    {
      id: 1,
      brand: 'EE Tech',
      title: 'Professional Electronics Kit Pro',
      description: 'Complete electronics toolkit for professional testing and development.',
      currentPrice: 599,
      originalPrice: 799,
      rating: 4.7,
      reviewCount: 89,
      icon: '⚡',
      isNew: true,
      onSale: true,
      isPopular: true,
      inWishlist: false
    },
    {
      id: 2,
      brand: 'EE Solutions',
      title: 'Industrial Equipment Bundle',
      description: 'Heavy-duty industrial equipment for manufacturing applications.',
      currentPrice: 2499,
      originalPrice: null,
      rating: 4.8,
      reviewCount: 156,
      icon: '⚙️',
      isPopular: true,
      inWishlist: true
    },
    {
      id: 3,
      brand: 'EE Components',
      title: 'Electronic Testing Device',
      description: 'Precision testing equipment for electronic component analysis.',
      currentPrice: 349,
      originalPrice: 449,
      rating: 4.3,
      reviewCount: 67,
      icon: '🔬',
      onSale: true,
      inWishlist: false
    },
    {
      id: 4,
      brand: 'EE Power',
      title: 'High-Efficiency Power Supply',
      description: 'Reliable power supply with advanced efficiency and safety features.',
      currentPrice: 189,
      originalPrice: null,
      rating: 4.6,
      reviewCount: 203,
      icon: '🔋',
      isPopular: true,
      inWishlist: false
    },
    {
      id: 5,
      brand: 'EE Instruments',
      title: 'Digital Oscilloscope Pro',
      description: 'Professional-grade digital oscilloscope with advanced features.',
      currentPrice: 1299,
      originalPrice: 1599,
      rating: 4.9,
      reviewCount: 78,
      icon: '📊',
      isNew: true,
      onSale: true,
      inWishlist: true
    },
    {
      id: 6,
      brand: 'EE Safety',
      title: 'Industrial Safety Monitor',
      description: 'Comprehensive safety monitoring system for industrial environments.',
      currentPrice: 799,
      originalPrice: null,
      rating: 4.4,
      reviewCount: 134,
      icon: '🛡️',
      isPopular: true,
      inWishlist: false
    }
  ];

  categories = [
    'Electronics',
    'Industrial Equipment',
    'Testing Equipment',
    'Power Supplies',
    'Safety Systems',
    'Components'
  ];

  brands = [
    'EE Tech',
    'EE Solutions', 
    'EE Components',
    'EE Power',
    'EE Instruments',
    'EE Safety'
  ];

  priceRanges = [
    'Under $200',
    '$200 - $500',
    '$500 - $1000',
    '$1000 - $2000',
    'Over $2000'
  ];

  features = [
    'New Arrivals',
    'On Sale',
    'Popular Items',
    'Free Shipping',
    'In Stock'
  ];

  toggleView(mode: 'grid' | 'list') {
    this.viewMode = mode;
  }

  toggleFilter(index: number) {
    this.expandedFilter = this.expandedFilter === index ? null : index;
  }

  addToCart(productId: number) {
    console.log(`Added product ${productId} to cart`);
  }

  toggleWishlist(product: any) {
    product.inWishlist = !product.inWishlist;
  }

  addToCompare(productId: number) {
    console.log(`Added product ${productId} to compare`);
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }
}
