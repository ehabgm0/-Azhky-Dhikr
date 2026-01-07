import { Component, ChangeDetectionStrategy, AfterViewInit, OnInit, inject } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { filter } from 'rxjs/operators';

declare var lucide: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, HeaderComponent, FooterComponent]
})
export class AppComponent implements AfterViewInit, OnInit {
  private router = inject(Router);

  ngOnInit() {
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe(() => {
      // Use a timeout to ensure the view has been rendered before creating icons
      setTimeout(() => this.createIcons(), 0);
    });
  }

  ngAfterViewInit() {
    // Initial icon render with a retry mechanism
    this.pollForIcons();
  }

  private createIcons(): void {
    if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  }

  private pollForIcons(attempts: number = 0): void {
    if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
      this.createIcons();
    } else if (attempts < 20) { // Try for up to 2 seconds
      setTimeout(() => this.pollForIcons(attempts + 1), 100);
    } else {
      console.error('Lucide icons library failed to load.');
    }
  }
}