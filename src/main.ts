import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => {
    // Show a minimal error in console in dev; avoid printing full stack/objects to the UI
    try {
      console.error('Bootstrap error:', err?.message ?? err);
    } catch {
      console.error('Bootstrap error');
    }
  });
