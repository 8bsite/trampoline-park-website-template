'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

const LINKS = [
  { href: '#zones', label: 'Zones' },
  { href: '#sessions', label: 'Sessions' },
  { href: '#parties', label: 'Parties' },
  { href: '#league', label: 'League' },
  { href: '#prices', label: 'Prices' },
  { href: '#faq', label: 'Questions' },
  { href: '#contact', label: 'Find us' }
];

/** navigation: fixed top bar: wordmark, Book button, Menu button opening a full-screen link overlay with contacts */
export default function Nav() {
  const [open, setOpen] = useState(false);
  // No class attribute until the bar has been hidden once; afterwards it stays, possibly empty (as classList does).
  const [cls, setCls] = useState<string | undefined>(undefined);
  const setHidden = (hide: boolean) => setCls(old => (hide ? 'is-hidden' : old === undefined ? undefined : ''));
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const returnFocus = useRef(true);
  const mounted = useRef(false);

  // Hide the bar when scrolling down, show it when scrolling up or near the top.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (y < 90) { setHidden(false); return; }
      if (delta > 0) setHidden(true);
      else if (delta < -2) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The overlay covers the page: stop the smooth wheel scrolling, lock the page scroll, move focus in and back out.
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    if (open) {
      window.motionKit?.wheel?.stop();
      document.documentElement.style.overflow = 'hidden';
      menu.current?.querySelector<HTMLElement>('a')?.focus();
    } else {
      window.motionKit?.wheel?.start();
      document.documentElement.style.overflow = '';
      if (returnFocus.current) toggle.current?.focus();
    }
  }, [open]);

  const shut = (focus = true) => { returnFocus.current = focus; setOpen(false); };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') shut();
    if (event.key === 'Tab' && menu.current) {
      const items = [...menu.current.querySelectorAll<HTMLElement>('a, button')];
      const first = items[0], end = items[items.length - 1];
      if (!first || !end) return;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); end.focus(); }
      else if (!event.shiftKey && document.activeElement === end) { event.preventDefault(); first.focus(); }
    }
  };

  return (
    <header id="nav" data-8b-section="navigation" className={cls} onFocus={() => setHidden(false)}>
      <a className="nav__logo m-text-7" href="#opening" aria-label="Hopla, back to the top">Hopla</a>
      {" "}
      <div className="nav__right">
        <a className="m-btn nav__book" href="#contact">
          <span className="m-btn__label">Book</span>
        </a>
        {" "}
        <button className="m-btn-2 nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => { if (open) shut(); else { returnFocus.current = true; setOpen(true); } }}>
          <span className="m-btn-2__label">Menu</span>
          <span className="nav__lines" aria-hidden="true" />
        </button>
      </div>
      <div className="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open} ref={menu} onKeyDown={onKeyDown}>
        <div className="menu__top">
          <span className="m-text-7 nav__logo" aria-hidden="true">Hopla</span>
          {" "}
          <button className="m-icon-btn menu__close" type="button" aria-label="Close menu" onClick={() => shut()}>
            <span className="m-icon-btn__icon" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Sections">
          <ul className="menu__list">
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="m-text-3" href={link.href} onClick={() => shut(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__foot">
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@hopla.example">hello@hopla.example</a>
          {" "}
          <span className="m-text-6">Unit 3, Furnace Yard, Sheffield S3</span>
        </div>
      </div>
    </header>
  );
}
