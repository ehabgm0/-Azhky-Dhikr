import { Component, ChangeDetectionStrategy, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';

declare var lucide: any;

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, NgOptimizedImage]
})
export class FooterComponent implements AfterViewInit {
  ngAfterViewInit() {
    lucide.createIcons();
  }
}