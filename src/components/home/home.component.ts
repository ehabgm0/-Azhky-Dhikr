import { Component, ChangeDetectionStrategy, signal, AfterViewInit, OnInit, OnDestroy } from '@angular/core';

declare var lucide: any;

type DonationStep = 'initial' | 'methodSelection' | 'showNumber';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements AfterViewInit, OnInit, OnDestroy {
  donationStep = signal<DonationStep>('initial');
  paymentMethod = signal<string>('');
  copyButtonText = signal<string>('نسخ الرقم');

  screenshots = [
    'https://i.ibb.co/h1w2X5N/1.jpg',
    'https://i.ibb.co/Q8Q8wJb/2.jpg',
    'https://i.ibb.co/184TfY2/3.jpg',
    'https://i.ibb.co/Z85w13f/4.jpg'
  ];
  currentScreenshotIndex = signal(0);
  private intervalId?: number;

  ngOnInit() {
    this.startSliderInterval();
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  ngAfterViewInit() {
    lucide.createIcons();
  }

  confirmIntention(): void {
    this.donationStep.set('methodSelection');
  }

  showNumber(method: string): void {
    this.paymentMethod.set(`حول الآن عبر ${method}`);
    this.donationStep.set('showNumber');
    setTimeout(() => {
        const finalElement = document.getElementById('donation-final');
        if (finalElement) {
            finalElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 100);
  }

  copyNumber(): void {
    const number = "01022679250";
    navigator.clipboard.writeText(number).then(() => {
      this.copyButtonText.set('تم النسخ!');
      setTimeout(() => {
        this.copyButtonText.set('نسخ الرقم');
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy: ', err);
      // Fallback for older browsers can be added here if needed
    });
  }

  selectScreenshot(index: number): void {
    this.currentScreenshotIndex.set(index);
    // Reset interval on manual selection
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    this.startSliderInterval();
  }

  private startSliderInterval(): void {
    this.intervalId = window.setInterval(() => {
      this.currentScreenshotIndex.update(prev => (prev + 1) % this.screenshots.length);
    }, 3000);
  }
}