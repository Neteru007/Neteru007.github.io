import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerIntl, MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

/** Parses YYYY-MM-DD as a local calendar day; new Date(string) would read it as UTC. */
function parse(value: string): Date | null {
  const [y, m, d] = value.split('-').map(Number);
  return y && m && d ? new Date(y, m - 1, d) : null;
}
const format = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function ukrainianLabels(): MatDatepickerIntl {
  return Object.assign(new MatDatepickerIntl(), {
    calendarLabel: 'Календар',
    openCalendarLabel: 'Відкрити календар',
    closeCalendarLabel: 'Закрити календар',
    prevMonthLabel: 'Попередній місяць',
    nextMonthLabel: 'Наступний місяць',
    prevYearLabel: 'Попередній рік',
    nextYearLabel: 'Наступний рік',
    prevMultiYearLabel: 'Попередні 24 роки',
    nextMultiYearLabel: 'Наступні 24 роки',
    switchToMonthViewLabel: 'Вибрати день',
    switchToMultiYearViewLabel: 'Вибрати місяць і рік',
  });
}

/** A date field whose picker asks for the year first, then the month and the day. */
@Component({
  selector: 'mg-date-field',
  imports: [MatDatepickerModule, MatFormFieldModule, MatInputModule],
  providers: [
    provideNativeDateAdapter(),
    { provide: MAT_DATE_LOCALE, useValue: 'uk-UA' },
    { provide: MatDatepickerIntl, useFactory: ukrainianLabels },
  ],
  templateUrl: './date-field.component.html',
  styleUrl: './date-field.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DateFieldComponent {
  label = input.required<string>();
  /** YYYY-MM-DD, or an empty string. */
  value = model('');
  min = input('1800-01-01');
  max = input('2200-12-31');

  date = computed(() => parse(this.value()));
  minDate = computed(() => parse(this.min()));
  maxDate = computed(() => parse(this.max()));
  pick(date: Date | null) {
    if (date) this.value.set(format(date));
  }
}
