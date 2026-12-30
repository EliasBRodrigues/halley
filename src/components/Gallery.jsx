import React from 'react';
const photos = [
  {src:'/images/galeria/geracao-atual.jpg', alt:'Desbravadores do Clube Halley reunidos em atividade', label:'Geração atual', cls:'large'},
  {src:'/images/galeria/investidura.jpg', alt:'Grupo reunido em cerimônia na igreja', label:'Momentos especiais', cls:''},
  {src:'/images/galeria/historico-clube.jpg', alt:'Registro antigo de integrantes do clube', label:'Nossa memória', cls:''},
  {src:'/images/galeria/historico-reuniao.jpg', alt:'Registro histórico de uma reunião', label:'Desde o começo', cls:''}
];
export default function Gallery() {
  return <section className="gallery section-wrap" id="galeria">
    <div className="gallery-heading"><div><div className="eyebrow dark"><span /> NOSSA CAMINHADA EM IMAGENS</div><h2>Memórias que<br /><em>nos conectam.</em></h2></div><p>Cada fotografia guarda um encontro, uma conquista e um capítulo da história do Clube Halley.</p></div>
    <div className="gallery-grid">
      {photos.map((p,i)=><figure className={p.cls} key={p.src}><img src={p.src} alt={p.alt} loading="lazy" /><figcaption><span>{p.label}</span><b>0{i+1}</b></figcaption></figure>)}
    </div>
  </section>;
}
