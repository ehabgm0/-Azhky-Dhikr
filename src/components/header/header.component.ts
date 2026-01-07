import { Component, ChangeDetectionStrategy, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

declare var lucide: any;

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink]
})
export class HeaderComponent implements AfterViewInit {
  ngAfterViewInit() {
    lucide.createIcons();
  }
}
