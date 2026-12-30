import React from 'react';
const founders = [
  ['Eden Charles da Silva','Diretor do Clube'],
  ['Wanessa Camargo','Diretoria fundadora'],
  ['Cleverson Rodrigues (Quico)','Diretoria fundadora'],
  ['Fabiano Matos','Diretoria fundadora'],
  ['Joice Miguel','Diretoria fundadora']
];
export default function Founders() {
  return <section className="founders">
    <div className="section-wrap founders-inner">
      <div className="founders-heading">
        <div className="eyebrow"><span /> QUEM FEZ PARTE DO COMEÇO</div>
        <h2>Uma história construída<br /><em>em equipe.</em></h2>
        <p>A fundação e reorganização do Clube Halley foi conduzida por Eden Charles da Silva, então diretor, juntamente com sua diretoria.</p>
      </div>
      <div className="founder-list">
        {founders.map(([name,role],i)=><div className="founder" key={name}><span className="founder-number">0{i+1}</span><div><strong>{name}</strong><small>{role}</small></div><i className="pi pi-arrow-up-right" /></div>)}
      </div>
    </div>
  </section>;
}
