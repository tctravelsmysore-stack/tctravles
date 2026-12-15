import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { LeadForm, hasSavedLead } from './LeadForm';

const SHOW_AFTER_MS = 8000;
const RETRY_WHILE_TYPING_MS = 10000;
const DISMISSED_KEY = 'tc_travels_popup_seen';
const QUIET_PATHS = ['/privacy-policy', '/terms-and-conditions', '/photo-credits'];

function seenThisVisit(): boolean {
  try {
    return window.sessionStorage.getItem(DISMISSED_KEY) !== null;
  } catch {
    return false;
  }
}

/** Asks for a name and number once per visit, a few seconds after the visitor arrives. */
export function LeadPopup() {
  const { pathname } = useLocation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const quiet = QUIET_PATHS.includes(pathname.replace(/\/+$/, ''));

  useEffect(() => {
    if (quiet || open || seenThisVisit() || hasSavedLead()) return;

    let timer = 0;
    const tryOpen = () => {
      if (seenThisVisit() || hasSavedLead()) return;
      // Never interrupt someone who is already filling in a form.
      if (document.activeElement?.matches('input, select, textarea')) {
        timer = window.setTimeout(tryOpen, RETRY_WHILE_TYPING_MS);
        return;
      }
      try {
        window.sessionStorage.setItem(DISMISSED_KEY, '1');
      } catch {
        // Storage unavailable (private mode)
      }
      setOpen(true);
    };
    timer = window.setTimeout(tryOpen, SHOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [quiet, open]);

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  // Following a link inside the popup should close it.
  useEffect(() => setOpen(false), [pathname]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lead-popup-title"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialogRef.current?.close();
      }}
      className="lead-popup fixed m-0 mt-auto sm:m-auto w-full max-w-none sm:max-w-md max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white p-0 text-[#1F2937] shadow-2xl backdrop:bg-black/50"
    >
      <div className="relative p-5 pb-7 sm:p-7">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
          className="absolute top-3 right-3 inline-flex items-center justify-center w-11 h-11 rounded-full text-slate-500 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
        <h2 id="lead-popup-title" className="font-display text-2xl font-bold text-[#32135B] pr-10">
          Planning a trip from Mysore?
        </h2>
        <p className="text-sm text-slate-600 mt-1 mb-4">
          Leave your number and we will call you with vehicle options and a quote.
        </p>
        <LeadForm leadSource={`Website Popup: ${pathname}`} buttonLabel="Call Me Back" />
      </div>
    </dialog>
  );
}
