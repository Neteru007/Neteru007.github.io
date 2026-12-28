import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { entryRedirect } from './app/core/routing/entry-redirect';

async function start() {
  const target = await entryRedirect(location);
  if (target) location.replace(target);
  else await bootstrapApplication(AppComponent, appConfig);
}
void start().catch((error) => {
  console.error('Application bootstrap failed', error);
  const host = document.querySelector('mg-root');
  // A prerendered page stays readable without the application; only an empty one needs a message.
  if (host && !host.hasChildNodes())
    host.textContent = 'Не вдалося завантажити сайт. Оновіть сторінку.';
});
