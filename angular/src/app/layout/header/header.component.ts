import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { ThemeService } from '../../core/theme/theme.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({
  selector: 'mg-site-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  readonly menuOpen = signal(false);
  readonly theme = inject(ThemeService);
}
