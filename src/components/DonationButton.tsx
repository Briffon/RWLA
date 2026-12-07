"use client";

import { useEffect, useState } from "react";
import { donationUrl } from "@/lib/events";

const cashAppAndroidIntent = `intent://cash.app/$Rosewill2009#Intent;scheme=https;package=com.squareup.cash;S.browser_fallback_url=${encodeURIComponent(donationUrl)};end`;

type DonationButtonProps = {
  children: React.ReactNode;
  className?: string;
};

export function DonationButton({ children, className = "button" }: DonationButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText("$Rosewill2009");
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const openCashApp = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Android browsers can launch the installed app directly. iPhone uses the
    // official Cash App universal link below, which is the supported handoff.
    if (/Android/i.test(navigator.userAgent)) {
      event.preventDefault();
      window.location.assign(cashAppAndroidIntent);
    }
  };

  return <>
    <button className={className} type="button" onClick={() => setOpen(true)}>{children}</button>
    {open ? <div className="donation-modal" role="presentation" onMouseDown={() => setOpen(false)}>
      <section className="donation-modal-panel" role="dialog" aria-modal="true" aria-labelledby="donation-modal-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="donation-modal-close" type="button" onClick={() => setOpen(false)} aria-label="Close donation options">×</button>
        <p className="eyebrow">Donate with Cash App</p>
        <h2 id="donation-modal-title">Support Rosewill&apos;s healing work.</h2>
        <p>Choose Cash App to send your gift. On a phone, this opens Cash App directly when it is installed.</p>
        <div className="donation-modal-actions">
          <a className="button" href={donationUrl} onClick={openCashApp}>Open Cash App</a>
          <button className="donation-copy" type="button" onClick={copyHandle}>{copied ? "Cashtag copied" : "Copy $Rosewill2009"}</button>
        </div>
      </section>
    </div> : null}
  </>;
}
