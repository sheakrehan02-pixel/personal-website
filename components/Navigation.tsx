'use client';

import { useEffect, useRef, useState } from 'react';
import { Arrow, Monogram } from './Marks';

const links = ['Home', 'About', 'Projects', 'Experience', 'Inspirations', 'Contact'];

export default function Navigation() {
  const [active, setActive] = useState('Home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map(name => document.getElementById(name.toLowerCase())!);
    function update() {
      const next = sections.filter(el => el.getBoundingClientRect().top <= innerHeight * 0.35);
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      setActive(end ? 'Contact' : links[Math.max(0, next.length - 1)]);
      setScrolled(scrollY > 40);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className={`mast ${scrolled ? 'scrolled' : ''} ${open ? 'expanded' : ''}`}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          menu.current?.focus();
        }
      }}>
      <div className="frame mast-inner">
        <a href="#home" aria-label="Rehan Sheak home" onClick={() => setOpen(false)}><Monogram /></a>
        <button className="menu-button" aria-expanded={open} aria-controls="navigation" ref={menu}
          onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'} <span /></button>
        <nav aria-label="Main" id="navigation">
          {links.slice(0, -1).map(name => (
            <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setOpen(false)}
              aria-current={active === name ? 'location' : undefined}>{name}</a>
          ))}
        </nav>
        <a className="contact-link" href="#contact" onClick={() => setOpen(false)}>
          Contact <Arrow angle={-45} size={17} />
        </a>
      </div>
    </header>
  );
}
