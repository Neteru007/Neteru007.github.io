import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GLOSSARY } from '../egyptian/glossary.data';
import { CRITICAL_MARKS, STATUS_INFO } from './kemet-view';

@Component({
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './kemet-method.component.html',
  styleUrl: './kemet-text.component.css',
})
export default class KemetMethodComponent {
  readonly glossary = GLOSSARY;
  readonly marks = CRITICAL_MARKS;
  readonly statuses = Object.values(STATUS_INFO);
}
