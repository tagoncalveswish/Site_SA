# Self Amor Club — Site

Site do **Self Amor Club**, um clube criativo de bem-estar, para promover workshops e eventos de Crafts, Wellness e Community. Está em inglês (por omissão) e em português.

- **Site:** https://tagoncalveswish.github.io/Site_SA/
- **Versão em português:** https://tagoncalveswish.github.io/Site_SA/?lang=pt

## Pastas

| Pasta | Conteúdo |
|---|---|
| `Site/` | O site: HTML, CSS, JavaScript, imagens e tipos de letra |
| `Mockups Site em PDF/` | Mockups do site em PDF: `v2_…` é a versão atual e `v1_…` a anterior |
| `Identidade & Marca/` | Guia da marca, logótipos e paleta de cores |
| `.github/workflows/` | Publicação automática no GitHub Pages |

## Editar o conteúdo

- **Eventos:** `Site/js/events.js`. Cada evento tem fotografia (`image`), data, hora, local, preço e link de inscrição, e as instruções estão no topo do ficheiro. Os eventos com data passam para o topo, o mais próximo fica em destaque (com a fotografia) e os que já passaram deixam de aparecer. Sem data nem local, o cartão mostra só a etiqueta "Coming soon" / "Em breve".
- **Textos:** `Site/js/i18n.js`, com uma secção `en` (inglês) e outra `pt` (português). Ao alterar um texto, altere-o nos dois idiomas.
- **Formulário de inscrição:** em `Site/js/config.js`, preencha `formEndpoint` com o endereço de um serviço de formulários (por exemplo, [Formspree](https://formspree.io)). Enquanto estiver vazio, o formulário convida a enviar uma mensagem pelo Instagram.

## Fotografias

As 12 fotografias em `Site/assets/img/photos/` são do [Pexels](https://www.pexels.com) e ilustram o site até haver fotografias dos workshops. A [licença do Pexels](https://www.pexels.com/license/) permite usá-las gratuitamente, também para fins comerciais, sem atribuição obrigatória. Mesmo assim, o rodapé credita o Pexels.

Para trocar uma fotografia, substitua o ficheiro por outro com o mesmo nome e formato, ou altere o caminho: em `Site/js/events.js` (campo `image`) para os eventos, e em `Site/index.html` para o início e os pilares. Tamanhos usados: 704 × 528 px nos eventos, 744 × 930 px nos pilares e 880 × 1075 px no início.

| Ficheiro | Onde aparece | Original |
|---|---|---|
| `hero-painting-workshop.webp` | Início | [Pexels 11000897](https://www.pexels.com/photo/11000897/) |
| `pillar-crafts.webp` | Pilar Crafts | [Pexels 4929612](https://www.pexels.com/photo/4929612/) |
| `pillar-wellness.webp` | Pilar Wellness | [Pexels 8964902](https://www.pexels.com/photo/8964902/) |
| `pillar-community.webp` | Pilar Community | [Pexels 8021127](https://www.pexels.com/photo/8021127/) |
| `event-canvas-painting.webp` | Canvas Painting | [Pexels 3817572](https://www.pexels.com/photo/3817572/) |
| `event-embroidery-sewing.webp` | Embroidery & Sewing | [Pexels 13631019](https://www.pexels.com/photo/13631019/) |
| `event-scrapbooking.webp` | Scrapbooking & Vision Boards | [Pexels 30101198](https://www.pexels.com/photo/30101198/) |
| `event-pet-portraits.webp` | Pet Portraits | [Pexels 20183869](https://www.pexels.com/photo/20183869/) |
| `event-outdoor-yoga.webp` | Outdoor Yoga | [Pexels 8172933](https://www.pexels.com/photo/8172933/) |
| `event-mindful-walks.jpg` | Mindful Walks | [Pexels 7348725](https://www.pexels.com/photo/7348725/) |
| `event-beach-brunch.webp` | Beach Brunch | [Pexels 8995677](https://www.pexels.com/photo/8995677/) |
| `event-boho-gathering.webp` | Boho Outdoor Gathering | [Pexels 7958188](https://www.pexels.com/photo/7958188/) |

## Publicar no GitHub Pages

1. No GitHub, abra **Settings → Pages** e, em **Source**, escolha **GitHub Actions**.
2. Envie as alterações para o ramo `main`. O workflow **Publicar site no GitHub Pages** publica a pasta `Site` sempre que ela muda.
3. O progresso aparece no separador **Actions**. Para publicar sem alterações (por exemplo, se a primeira tentativa falhou porque o Pages ainda não estava ativo), abra o workflow e use **Run workflow**.

Se escolher **Deploy from a branch** (ramo `main`, pasta raiz), o link também funciona: o `index.html` da raiz encaminha para a pasta `Site`.

## Ver no computador

Abra `Site/index.html` no browser. Não é preciso instalar nada.
