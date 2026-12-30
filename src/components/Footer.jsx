import React from 'react';
export default function Footer() {
  return <footer className="footer" id="contato">
    <div className="footer-main section-wrap">
      <a className="footer-brand" href="#inicio"><img src="/images/logo-halley.svg" alt="" /><span>CLUBE<br />HALLEY</span></a>
      <div className="footer-message"><h2>O próximo capítulo<br /><em>continua com a gente.</em></h2><p>Clube de Desbravadores Halley · Cajati, São Paulo</p></div>
      <a className="back-top" href="#inicio">Voltar ao topo <i className="pi pi-arrow-up" /></a>
    </div>
    <div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} Clube de Desbravadores Halley</span><span>Fundado em 1996 · Cajati — SP</span></div>
  </footer>;
}
