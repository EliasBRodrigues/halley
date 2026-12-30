import React from 'react';
export default function About() {
  return <section className="about section-wrap" id="sobre">
    <div className="about-copy">
      <div className="eyebrow dark"><span /> QUEM SOMOS</div>
      <h2>Mais que um clube.<br /><em>Uma missão.</em></h2>
      <p>O Clube de Desbravadores Halley faz parte de uma jornada de aprendizado, amizade, liderança e serviço. Por meio de experiências, atividades e convivência, cada geração é convidada a crescer e contribuir com a comunidade.</p>
      <p>Com raízes na Igreja Adventista do Sétimo Dia de Cajati, seguimos valorizando a formação física, mental, social e espiritual de crianças e adolescentes.</p>
      <a className="underlined-link" href="#historia">Descubra nossa trajetória <i className="pi pi-arrow-right" /></a>
    </div>
    <div className="about-photo">
      <img src="/images/galeria/geracao-atual.jpg" alt="Integrantes da geração atual do Clube Halley reunidos" />
      <div className="photo-note"><strong>Uma história viva</strong><span>Gerações que constroem o futuro.</span></div>
    </div>
  </section>;
}
