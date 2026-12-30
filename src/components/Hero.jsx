import React from 'react';
import { Button } from 'primereact/button';

export default function Hero() {
  return <section className="hero" id="inicio">
    <div className="hero-image" role="img" aria-label="Desbravadores do Clube Halley reunidos" />
    <div className="hero-shade" />
    <div className="hero-content">
      <div className="eyebrow"><span /> UMA HISTÓRIA DE FÉ, AMIZADE E SERVIÇO</div>
      <h1>Uma jornada<br /><em>que atravessa</em><br />gerações.</h1>
      <p>Desde 1996, formando memórias, desenvolvendo talentos e inspirando novas gerações em Cajati.</p>
      <div className="hero-actions">
        <Button label="Nossa história" icon="pi pi-arrow-down" onClick={() => document.querySelector('#historia')?.scrollIntoView({behavior:'smooth'})} />
        <a className="text-link" href="#video"><i className="pi pi-play-circle" /> Assistir apresentação</a>
      </div>
    </div>
    <div className="hero-stamp"><img src="/images/logo-desbravadores.png" alt="Emblema dos Desbravadores" /><span>DESDE<br /><b>1996</b></span></div>
    <div className="hero-bottom"><span>CAJATI — SÃO PAULO</span><span>CLUBE DE DESBRAVADORES HALLEY</span></div>
  </section>;
}
