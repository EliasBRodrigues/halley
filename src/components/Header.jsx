import React from 'react';
import { useState } from 'react';
import { Button } from 'primereact/button';

const links = [
  ['Início', '#inicio'], ['O clube', '#sobre'], ['Nossa história', '#historia'],
  ['Galeria', '#galeria'], ['Vídeo', '#video']
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <a className="brand" href="#inicio" aria-label="Clube Halley - início">
      <img src="/images/logo-halley.svg" alt="Símbolo do Clube Halley" />
      <span><strong>CLUBE HALLEY</strong><small>DESBRAVADORES • CAJATI</small></span>
    </a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menu">
      <i className={open ? 'pi pi-times' : 'pi pi-bars'} />
    </button>
    <nav className={open ? 'nav nav-open' : 'nav'}>
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <Button label="Conheça o clube" icon="pi pi-arrow-up-right" size="small"
        onClick={() => document.querySelector('#sobre')?.scrollIntoView({behavior:'smooth'})} />
    </nav>
  </header>;
}
