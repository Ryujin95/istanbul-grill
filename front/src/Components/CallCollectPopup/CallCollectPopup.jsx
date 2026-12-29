import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import './CallCollectPopup.css';

const sessionKey = 'istanbul-grill:call-and-collect-shown';
let shownThisPage = false;

const CallCollectPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (shownThisPage) return;

    try {
      if (sessionStorage.getItem(sessionKey) === '1') return;
      sessionStorage.setItem(sessionKey, '1');
    } catch {
      // L’accueil reste utilisable lorsque le stockage est indisponible.
    }

    shownThisPage = true;
    setIsOpen(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const closePopup = () => {
    dialogRef.current?.close();
    setIsOpen(false);
  };

  const handleCall = () => {
    try {
      track('call_and_collect_click');
    } catch {
      // Une indisponibilité des statistiques ne doit pas empêcher l’appel.
    }
  };

  const handleKeyDown = (event) => {
    if (event.key !== 'Tab') return;

    const controls = dialogRef.current.querySelectorAll('button, a[href]');
    const first = controls[0];
    const last = controls[controls.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      className="call-collect-dialog"
      aria-labelledby="call-collect-title"
      aria-describedby="call-collect-subtitle call-collect-description"
      onCancel={(event) => {
        event.preventDefault();
        closePopup();
      }}
      onClose={() => setIsOpen(false)}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) closePopup();
      }}
    >
      <div className="call-collect-content">
        <button
          type="button"
          className="call-collect-close"
          aria-label="Fermer la fenêtre Call & Collect"
          onClick={closePopup}
        >
          <span aria-hidden="true">×</span>
        </button>
        <span className="call-collect-brand">Istanbul Grill</span>
        <h2 id="call-collect-title">Call &amp; Collect</h2>
        <p id="call-collect-subtitle" className="call-collect-subtitle">
          Commandez par téléphone, récupérez sur place !
        </p>
        <p id="call-collect-description" className="call-collect-description">
          Choisissez vos plats, appelez-nous pour passer votre commande et venez la
          récupérer directement au restaurant.
        </p>
        <a className="call-collect-call" href="tel:0130322169" onClick={handleCall}>
          Appeler le restaurant
        </a>
        <p className="call-collect-number">01 30 32 21 69</p>
      </div>
    </dialog>
  );
};

export default CallCollectPopup;
