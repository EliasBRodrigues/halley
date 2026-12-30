import React from 'react';
const milestones = [
  {year:'1996', tag:'O começo', title:'Uma nova identidade para Cajati', text:'A Associação Paulista Sul (APS) encaminhou às igrejas locais o pedido para a escolha de nomes oficiais para os clubes, considerando o crescimento da cidade e a possibilidade de novas igrejas.'},
  {year:'1996', tag:'A escolha do nome', title:'A inspiração no Cometa Halley', text:'Entre as sugestões estavam Ápice, Altos do Vale e Halley. Em reunião administrativa, a diretoria consultou o livro ATLAS para conhecer o cometa, seu simbolismo, trajetória e impacto histórico.'},
  {year:'1996', tag:'Oficialização', title:'Nasce o Clube Halley', text:'A proposta foi encaminhada e aceita oficialmente pela Associação Paulista Sul, marcando o início de uma nova identidade para o clube.'},
  {year:'Hoje', tag:'Continuidade', title:'Uma missão que segue adiante', text:'Desde a fundação, o clube passou por períodos de maior e menor atividade, conforme a disponibilidade de liderança, mantendo sua missão educativa e espiritual.'}
];
export default function History() {
  return <section className="history section-wrap" id="historia">
    <div className="section-intro">
      <div className="eyebrow"><span /> MEMÓRIA E IDENTIDADE</div>
      <h2>O tempo passa.<br /><em>A história permanece.</em></h2>
      <p>Uma trajetória construída por pessoas, propósito e muitas gerações de desbravadores.</p>
    </div>
    <div className="timeline">
      {milestones.map((m,i)=><article className="timeline-row" key={i}>
        <div className="timeline-date">{m.year}<span>{m.tag}</span></div>
        <div className="timeline-dot" />
        <div className="timeline-text"><h3>{m.title}</h3><p>{m.text}</p></div>
      </article>)}
    </div>
    <div className="history-photos">
      <figure><img src="/images/galeria/historico-reuniao.jpg" alt="Registro histórico de integrantes do clube" /><figcaption>Os primeiros registros</figcaption></figure>
      <figure><img src="/images/galeria/historico-clube.jpg" alt="Grupo de desbravadores em atividade" /><figcaption>Memórias de outras gerações</figcaption></figure>
    </div>
  </section>;
}
