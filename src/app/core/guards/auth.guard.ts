
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const localSession = localStorage.getItem('demo_session');
  const sessionSession = sessionStorage.getItem('demo_session');

  const session = localSession || sessionSession;

  if (session) {

    try {
      const parsed = JSON.parse(session);

      if (parsed.authenticated === true) {
        return true;
      }
    } catch {
      localStorage.removeItem('demo_session');
      sessionStorage.removeItem('demo_session');
    }
  }

  return router.createUrlTree(['/login']);
};
