import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="not-found">
      <h1>404</h1>
      <p>This page doesn't exist.</p>
      <a routerLink="/">Go home</a>
    </section>
  `,
  styles: `
    .not-found {
      text-align: center;
      padding: 4rem 1rem;
    }
    h1 {
      font-size: 3rem;
      margin: 0;
    }
  `,
})
export class NotFound {}
