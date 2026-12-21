# AGENTS.md — Website pessoal (Spirit)

## Projeto
- Site pessoal/portfólio estático de **Spirit**.
- Domínio principal: `https://spiritt.cv` (secundário: `spiri7.net`).
- Repo: `https://github.com/NASA-LB/website` (branch `main`).
- Deploy: Cloudflare Pages/Workers & Pages (automático via GitHub). **Nunca publicar/push sem aprovação explícita do dono.**

## Regras
- Responder e documentar em português brasileiro.
- Não inventar informações pessoais, experiências profissionais, credenciais, links ou projetos concluídos.
- Não expor dados privados/técnicos sensíveis.
- Não usar serviços pagos, backend ou banco de dados (orçamento R$ 0,00).
- Preservar a infraestrutura Cloudflare existente; não alterar DNS sem autorização.
- Priorizar site estático, rápido e responsivo (mobile-first na prática).
- Não fazer redesign nem alterar sistemas que funcionam; mudanças cirúrgicas.

## Estrutura
- `index.html` — marcação/SEO/estrutura.
- `styles.css` — identidade visual, layout, responsividade, motion.
- `app.js` — renderização do conteúdo, interações, canvas/reveals/menu.
- `content.js` — **fonte única de conteúdo** (projetos, textos, links, status). Editar aqui para atualizar o site.
- `assets/` — favicon, OG image, capas SVG originais, capas `.webp` em `assets/projects/` e ícones em `assets/icons/`.
- `.assetsignore` — exclui do deploy `_shots/`, `_test_signal.html`, `_temp_todo.txt`, `assets/icons/` (não usados), docs e configs.
- `.gitignore` — exclui do Git `_shots/`, `_test_signal.html`, `_temp_todo.txt`, `node_modules/` e `.wrangler/`.
- `_shots/` — capturas de validação local (não vai para o deploy).
- `_test_signal.html` e `_temp_todo.txt` — artefatos antigos de depuração (não vão para o deploy nem para o Git; podem ser removidos depois).

## Design
- Conceito: "SINAL / LABORATÓRIO PESSOAL" (editorial técnico, escuro, elegante, experimental).
- Paleta: grafite `#0C0D0C`, off-white `#ECE9E2`, acento lima `#B7FF6A`.
- Tipografia: Space Grotesk (UI), Instrument Serif (acento), IBM Plex Mono (meta).
- Monograma: "S" estilizado (mesmo path de `assets/favicon.svg`) no header.
- Respeitar `prefers-reduced-motion`; animações leves e com propósito.

## Identidade e conteúdo (regras do dono)
- Nome público: **Spirit** (masculino). Nunca usar "NASA" publicamente.
- GitHub: preservar `NASA-LB` nos links reais (`https://github.com/NASA-LB`, `@NASA-LB`, `https://github.com/NASA-LB/website`).
- Discord: sem usuário/convite público; exibir "Em breve" e manter o botão "Copiar usuário" oculto (`hidden` + `.is-hidden`).
- FOCO no hero: `Jogos • tecnologia • automação • software`.
- Não enfatizar IA; não inventar qualificações.
- Projetos:
  - **Fazenda dos Pets** — verde; status "em desenvolvimento"; capturas reais antigas (v21) OK.
  - **ARCHIVX** — usar a arte oficial enviada pelo dono (`assets/projects/archivx-cover-oficial.webp`, azul e preto com três personagens e o nome do clã). Textos do projeto são neutros quanto à cor.
  - **CLA** — **azul**; não confundir com ARCHIVX. Não há card/conteúdo de CLA no site; não inventar.
  - **SOUL RESONANCE** — **vermelho**; preservar o personagem Stein; arte conceitual deve ser identificada como conceito, nunca como captura real ou funcionalidade concluída.
  - **KAEL — ARCHIVX BOT** — manter identidade visual atual (capa teal/robô) e status "experimental".
- Imagens de projeto: a primeira é a capa; `gallery` é opcional e aparece no modal.

## SINAL_01 (canvas do hero)
- Requisitos: partículas animadas, anéis e conexões, reação ao cursor, **pulsos ao clicar**, contador inicial `X 500 / Y 500`, coordenadas atualizando na interação e voltando a `500/500` ao sair.
- Causa do bug antigo (captura `_shots/debug-hero.png`, 23:49): a página era de uma revisão anterior do `app.js`/`index.html`, com o canvas vazio e `X 000 / Y 000`; o site publicado não podia estar rodando estes arquivos (o repo só tinha o commit inicial). No estado atual o canvas já renderizava; faltavam os pulsos ao clicar.
- Implementação atual em `app.js` (`initSignal`): primeiro frame pintado de forma síncrona (sem monkey-patch de `requestAnimationFrame`), fallback quando não existe `ctx.createConicGradient`, coordenadas limitadas a `000–999`, pausa quando o canvas sai da tela/aba oculta, e lista de pulsos (`pointerdown`) desenhada como dois anéis lima que expandem por ~900 ms.
- Cache: `index.html` referencia `styles.css?v=8`, `content.js?v=9`, `app.js?v=8` e `assets/favicon.svg?v=5`. Subir a versão ao alterar esses arquivos.

## Publicação (21/12/2026)
- **Aprovado visualmente pelo dono e publicado.** Commit `b35a99a` em `main` (`https://github.com/NASA-LB/website`), push realizado às 04:32 UTC de 21/12/2026.
- Cloudflare Workers Builds detectou o push e implantou a versão `df217543` (status Pronto, build de 38 s, 100% do tráfego). Endereço principal: **`https://spiritt.cv/`** (URL do Worker: `https://website.eduardogaldinode.workers.dev/`).
- `wrangler.jsonc` validado com `wrangler deploy --dry-run` (sem credenciais locais; o deploy é feito pela integração Git da Cloudflare).
- **Domínio `spiritt.cv` conectado (autorizado pelo dono em 21/12/2026):**
  - Removidos os 4 registros A/AAAA incorretos de `www.spiritt.cv` (causavam Cloudflare Error 1000).
  - `spiritt.cv` e `www.spiritt.cv` adicionados como domínios personalizados do Worker `website` (a Cloudflare criou os registros Worker `website` com proxy).
  - Registro TXT `_discord.spiritt.cv` (`dh=...`) preservado. Nenhum outro registro alterado; `spiri7.net` não foi tocado.
  - Duas regras de redirecionamento 301 (Redirecionamentos Únicos, 2 de 10 do plano free): `https://www.spiritt.cv/*` → `https://spiritt.cv/${1}` e `http://www.spiritt.cv/*` → `https://spiritt.cv/${1}`, preservando caminho e query string.
  - Validado: `https://spiritt.cv/` responde 200; `https://www.spiritt.cv/...` e `http://www.spiritt.cv/...` respondem 301 para `https://spiritt.cv/...`; certificado Google Trust Services `CN=spiritt.cv` com SAN `spiritt.cv`, `www.spiritt.cv`, `*.www.spiritt.cv` (válido até 19/02/2027); 0 erros de console/requisições em desktop e mobile no domínio próprio; assets e SINAL_01 funcionando.
  - Observação: `http://spiritt.cv/` ainda responde 200 direto (sem forçar HTTPS); opcional habilitar "Always Use HTTPS" na zona se desejado.

## Estado atual (21/12/2026)
Correções aplicadas, commitadas e publicadas:
- `index.html`: GitHub corrigido para `NASA-LB` (JSON-LD, nav, card de contato); monograma "S"; Discord "Em breve" com botão de copiar oculto; `</div>` extra removido no bloco de contato; `src=""` removido de `#dialog-image`; `dialog-tech` com classe `dialog-tags`; versões `?v=8` (`content.js?v=9`).
- `content.js`: ARCHIVX neutro quanto à cor, arte oficial enviada pelo dono e `imageAlt` descritivo; SOUL RESONANCE com legendas de arte conceitual e status em desenvolvimento; demais projetos preservados.
- `app.js`: títulos das seções usam `title` + `titleAccent`; Laboratório usa `label`/`note`; cards usam `short`/`tags`; modal usa `short` e `tags`; Discord usa `#copy-discord` e oculta o botão quando não há usuário; SINAL_01 reescrito com pulsos ao clicar.
- `styles.css`: `.copy-btn` (substitui `.contact-copy`), `.copy-btn.is-hidden`/`[hidden]` com `display:none`, estilos de `.dialog-tags`/`.dialog-empty`, galeria com `object-fit: contain`, foco visível com `var(--accent)`.
- `assets/projects/archivx-cover-oficial.webp`: arte oficial do ARCHIVX enviada pelo dono (1600×908, azul e preto). A cópia duplicada `archivx-cover.webp` foi removida do Git e do disco; a capa vermelha anterior e os ícones recoloridos não são usados no site (ícones ficam fora do deploy). `assets/projects/fazenda-cover.webp`: faixa preta removida, captura centralizada em fundo desfocado (1400×875).
- `.assetsignore`: `_shots/`, `_test_signal.html`, `_temp_todo.txt`, `assets/icons/` e arquivos de projeto fora do deploy.
- `.gitignore`: artefatos temporários e pastas locais fora do Git.

## Validação antes de publicar
- Rodar localmente (`python -m http.server 8765 --bind 127.0.0.1 --directory C:\Users\NASA\Documents\sla\website`).
- Verificar responsividade, console, links, acessibilidade básica e desempenho.
- Capturar screenshots para revisão e abrir as imagens.
- Só commitar/push após aprovação final do dono.

### Última validação (21/12/2026, Edge headless via CDP em `http://127.0.0.1:8765/`)
- Desktop 1440×900 e mobile 390×844: 0 erros de console, 0 requisições falhas, 0 overflow horizontal.
- SINAL_01: `X 500 / Y 500` inicial; animação entre frames; hover → `X 680 / Y 380`; sair → `X 500 / Y 500`; clique mostra os anéis de pulso (capturas `_shots/diag/v2-signal-*.png`).
- `prefers-reduced-motion`: canvas pintado, sem animação, coordenadas ainda respondem ao cursor.
- Conteúdo: FOCO correto; títulos completos; 6 cards do Laboratório sem "undefined"; 4 projetos com textos/tags/imagens; modais abrem, galerias carregam e trocam a imagem principal; deep link `#projeto/soul-resonance` funciona.
- GitHub `NASA-LB` em nav/card/JSON-LD; Discord "Em breve" sem botão visível; nenhuma ocorrência de `spirit-lb` ou "azul" no texto renderizado.
- Capturas: `_shots/diag/final-*.png`, `v2-*.png`, `sec-*.png`, `dialog-*.png`.

## Pendências / limitações
- `spiri7.net` não resolve e não há zona configurada; não foi tocado.
- CLA: não há card, textos ou assets no site; a regra de cor (azul) fica registrada para quando o dono fornecer conteúdo.
- `og-cover.png` já está correto (Spirit, sem "IA" nem monograma "N"); as URLs canônicas/OG apontam para `https://spiritt.cv/` e agora correspondem ao endereço ativo.
- `_test_signal.html` e `_temp_todo.txt` continuam na pasta local, fora do deploy e do Git; remover só com autorização.
- Validação da versão publicada: capturas `_shots/diag/pub-*.png` (workers.dev) e `_shots/diag/dom-*.png` (spiritt.cv).
- Opcional: ativar "Always Use HTTPS" na zona `spiritt.cv` para redirecionar também `http://spiritt.cv/` para HTTPS (hoje o apex responde 200 em HTTP e HTTPS; `www` já redireciona para HTTPS no apex).
