import React from 'react';
import { Button } from 'primereact/button';

// Substitua pelo ID do vídeo: em https://www.youtube.com/watch?v=ABC123, o ID é ABC123.
const YOUTUBE_VIDEO_ID = 'JcyYbGJnIHU';

export default function VideoSection() {
  const hasVideo = YOUTUBE_VIDEO_ID !== 'COLOQUE_ID_DO_VIDEO';
  return <section className="video-section" id="video">
    <div className="video-inner section-wrap">
      <div className="eyebrow"><span /> CONHEÇA O CLUBE HALLEY</div>
      <h2>Uma história que<br /><em>merece ser contada.</em></h2>
      <p>Assista à apresentação e conheça um pouco mais da nossa trajetória.</p>
      {hasVideo ? <div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`} title="Apresentação do Clube Halley" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div> :
      <div className="video-placeholder"><i className="pi pi-play-circle" /><div><strong>Vídeo de apresentação</strong><span>O vídeo será exibido aqui assim que o link for configurado.</span></div><span className="placeholder-badge">YOUTUBE</span></div>}
      <a className="youtube-link" href={hasVideo ? `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}` : 'https://www.youtube.com/'} target="_blank" rel="noreferrer"><Button label="Assistir no YouTube" icon="pi pi-youtube" /></a>
    </div>
  </section>;
}
