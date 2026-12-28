import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { serviceContacts } from '../../core/config/contacts';
import { LibraryComponent } from '../library/library.component';
@Component({
  standalone: true,
  imports: [RouterLink, LibraryComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export default class HomeComponent {
  readonly contacts = serviceContacts;
}
