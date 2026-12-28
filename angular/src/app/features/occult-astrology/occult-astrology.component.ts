import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { calculators } from './calculators.data';

@Component({
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './occult-astrology.component.html',
  styleUrl: './occult-astrology.component.css',
})
export default class OccultAstrologyComponent {
  readonly calculators = calculators;
}
