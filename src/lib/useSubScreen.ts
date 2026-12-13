"use client";
import { useEffect, useRef } from "react";

/**
 * Relie un « sous-écran » (jeu, quiz, révision…) à l'historique du navigateur :
 * le bouton retour du téléphone ferme le sous-écran au lieu de quitter toute la page.
 * `close` doit être stable ou sans effet de bord si rappelé.
 */
export function useSubScreen(active: boolean, close: () => void) {
  const pushed = useRef(false);
  const closeRef = useRef(close);
  closeRef.current = close;

  useEffect(() => {
    if (active && !pushed.current) {
      // on conserve l'état interne de Next (sinon il recharge la page au retour)
      window.history.pushState({ ...(window.history.state ?? {}), nourSub: true }, "");
      pushed.current = true;
    } else if (!active && pushed.current) {
      pushed.current = false;
      if (window.history.state?.nourSub) window.history.back();
    }
  }, [active]);

  useEffect(() => {
    const onPop = () => {
      if (pushed.current) {
        pushed.current = false;
        closeRef.current();
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
}
