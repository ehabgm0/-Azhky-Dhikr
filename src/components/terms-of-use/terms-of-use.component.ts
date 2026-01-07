import { Component, ChangeDetectionStrategy, AfterViewInit, inject, ElementRef, Renderer2 } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-terms-of-use',
  templateUrl: './terms-of-use.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink]
})
export class TermsOfUseComponent implements AfterViewInit {
    private el = inject(ElementRef);
    private renderer = inject(Renderer2);

    ngAfterViewInit() {
      this.renderer.setProperty(this.el.nativeElement, 'scrollTop', 0);
      window.scrollTo(0, 0);
    }
}
