'use client';

import { useEffect } from 'react';

const sessionKey = 'portfolio-visit-notified';

export function VisitNotifier() {
  useEffect(() => {
    if (sessionStorage.getItem(sessionKey)) {
      return;
    }

    sessionStorage.setItem(sessionKey, 'pending');

    void fetch('/api/visit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ path: window.location.pathname }),
      keepalive: true,
    })
      .then((response) => {
        if (!response.ok) {
          sessionStorage.removeItem(sessionKey);
          console.error('Échec de la notification de visite:', response.status);
        }
      })
      .catch((error: unknown) => {
        sessionStorage.removeItem(sessionKey);
        console.error('Échec de la notification de visite:', error);
      });
  }, []);

  return null;
}
