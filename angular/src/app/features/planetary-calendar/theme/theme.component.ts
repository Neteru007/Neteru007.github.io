import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/** Carries the calendar theme, so it loads with the calendar and not with the whole site. */
@Component({
  selector: 'mg-calendar-theme',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './theme.component.html',
  styleUrl: './theme.component.scss',
})
export class CalendarThemeComponent {}
