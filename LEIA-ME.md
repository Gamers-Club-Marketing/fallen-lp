# Dia do Fico · FalleN × Gamers Club

Landing page estática e responsiva, desenvolvida a partir dos materiais fornecidos em `Dia_do_Fico_FALLEN`.

## Abrir e editar

- Abra `dist/index.html` diretamente no navegador ou sirva a pasta `dist`.
- Edite a estrutura e os textos em `dist/index.html`.
- Edite as histórias dos quatro capítulos em `dist/app.js`.
- Edite cores, espaçamentos e versões para celular em `dist/styles.css`.
- Os arquivos da identidade ficam em `dist/assets`.
- Para prévia com servidor: `npm run dev`, em `http://127.0.0.1:4173`.

## Conteúdo e comportamento

- Abertura com o selo dourado, a fonte Maghfirea e os logos da campanha.
- Quatro capítulos navegáveis por clique ou teclado.
- Regra de avanço: 3 de 4 missões por capítulo.
- Medalha ao concluir os quatro capítulos; moldura ao completar as 16 missões.
- Tributo no altar de Inferno, com imagem ampliável, e rotação dos quatro mapas.
- Menu adaptado para celular, navegação por âncoras e suporte à preferência por movimento reduzido.

## Integração

O CTA "Jogar na Gamers Club" aponta para `https://gamersclub.com.br/missions` (destino definitivo das missões, definido em 07/12/2026). A logo do header segue para a home `https://gamersclub.com.br/`. A URL `gamersclub.com.br/diadofico` que consta do KV é o endereço proposto da própria landing page, por isso não foi usada como destino de um botão que criaria um retorno à mesma página.

Os capítulos são apresentados como conteúdo editorial. Autenticação, progresso real e resgate das recompensas são feitos na plataforma da Gamers Club, sem simular uma integração nesta LP.

As datas de início e término não foram incluídas porque não constam dos materiais fornecidos. A carta da segunda prancheta continha Lorem ipsum e foi omitida.

## Publicar

A pasta `dist` pode ser publicada em hospedagem estática ou incorporada ao projeto do site da campanha. Não exige instalação de dependências nem uma etapa de build. Fontes, imagens e scripts são locais.
