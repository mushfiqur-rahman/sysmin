"use client";

import { useEffect, useId, useRef, useState } from "react";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

type Props = {
  links: { href: string; label: string }[];
  label: string;
  openLabel: string;
  closeLabel: string;
};

/** Disclosure-pattern menu for small screens. Escape closes and returns focus. */
export default function MobileNav({ links, label, openLabel, closeLabel }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="inline-grid size-10 place-items-center rounded-md border border-border text-fg hover:bg-surface-2"
      >
        {open ? (
          <HiOutlineXMark aria-hidden="true" className="size-6" />
        ) : (
          <HiOutlineBars3 aria-hidden="true" className="size-6" />
        )}
        <span className="sr-only">{open ? closeLabel : openLabel}</span>
      </button>
      <nav
        id={panelId}
        aria-label={label}
        hidden={!open}
        className="absolute inset-x-0 top-16 border-b border-border bg-surface shadow-lg"
      >
        <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 text-base font-medium text-fg hover:bg-surface-2"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
