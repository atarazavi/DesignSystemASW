import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'e2-banner',
  templateUrl: './e2-banner.component.html',
  styleUrls: ['./e2-banner.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule]
})
export class E2BannerComponent {
  bannerData = {
    image: 'assets/images/banner-placeholder.jpg',
    title: 'Design System Test Banner',
    description: 'This is a test banner component for design system validation',
    ctaText: 'Learn More',
    ctaUrl: '#'
  };
}