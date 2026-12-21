# Spirit — website pessoal

Site pessoal e portfólio de **Spirit**, com foco em projetos, experimentos e identidade visual própria.

## Stack

- HTML + CSS + JavaScript puro (estático, sem build)
- Conteúdo centralizado em `content.js`
- Compatível com Cloudflare Pages (deploy automático via GitHub)

## Estrutura

- `index.html` — marcação e estrutura da página
- `styles.css` — estilos, responsividade e animações
- `app.js` — interações, renderização dos projetos e efeitos
- `content.js` — **edite aqui** para atualizar textos, projetos, links e contatos
- `assets/` — favicon, capas SVG e imagem Open Graph
- `robots.txt` / `sitemap.xml` — SEO

## Como editar conteúdo

Abra `content.js` e altere os blocos:

- `site` — nome, domínio, descrição e links de contato
- `about` — texto e interesses
- `projects` — projetos (nome, status, descrição, tags, destaques, links, imagem)
- `lab` — áreas do laboratório
- `contact` — canais de contato
- `footer` — nota do rodapé

Para adicionar um novo projeto, copie um objeto dentro de `projects` e ajuste os campos.

## Rodar localmente

Na pasta `website/`:

```bash
python -m http.server 8765
```

Depois abra `http://localhost:8765/`.

## Publicação

O repositório está conectado à implantação automática da Cloudflare Pages.
Antes de qualquer push, validar localmente e obter aprovação do dono.
