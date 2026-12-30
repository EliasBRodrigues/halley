# Clube Halley — site institucional

Projeto frontend de apresentação do Clube de Desbravadores Halley, desenvolvido com React, Vite e PrimeReact.

## Requisitos
- Node.js 18 ou superior
- npm

## Executar localmente
```bash
npm install
npm run dev
```
Abra o endereço informado pelo Vite (normalmente http://localhost:5173).

## Gerar build de produção
```bash
npm run build
npm run preview
```

## Configurar o vídeo do YouTube
Abra `src/components/VideoSection.jsx` e altere:
```js
const YOUTUBE_VIDEO_ID = 'COLOQUE_ID_DO_VIDEO';
```
Para um link como `https://www.youtube.com/watch?v=AbCdEf123`, use apenas `AbCdEf123`.

## Imagens
As imagens fornecidas foram copiadas para `public/images/galeria/`. O logotipo enviado foi mantido em `public/images/logo-halley.svg`, e o emblema geral dos Desbravadores em `public/images/logo-desbravadores.png`.

## Conteúdo histórico
A linha do tempo utiliza as informações fornecidas sobre a fundação em 1996, a escolha do nome, a aprovação da APS e a continuidade das atividades. O número inicial de desbravadores não foi estimado porque não foi informado.
