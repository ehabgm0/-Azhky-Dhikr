import { Component, ChangeDetectionStrategy, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

declare var lucide: any;

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink]
})
export class FooterComponent implements AfterViewInit {
  ngAfterViewInit() {
    lucide.createIcons();
  }
}
