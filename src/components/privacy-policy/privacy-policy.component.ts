import { Component, ChangeDetectionStrategy, AfterViewInit, inject, ElementRef, Renderer2 } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink]
})
export class PrivacyPolicyComponent implements AfterViewInit {
    private el = inject(ElementRef);
    private renderer = inject(Renderer2);

    ngAfterViewInit() {
      this.renderer.setProperty(this.el.nativeElement, 'scrollTop', 0);
      window.scrollTo(0, 0);
    }
}
