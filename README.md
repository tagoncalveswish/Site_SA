# Self Amor Club — Site

Site do **Self Amor Club**, um clube criativo de bem-estar, para promover workshops e eventos de Crafts, Wellness e Community. Está em inglês (por omissão) e em português.

- **Site:** https://tagoncalveswish.github.io/Site_SA/
- **Versão em português:** https://tagoncalveswish.github.io/Site_SA/?lang=pt

## Pastas

| Pasta | Conteúdo |
|---|---|
| `Site/` | O site: HTML, CSS, JavaScript, imagens e tipos de letra |
| `Mockups Site em PDF/` | Mockup do site em PDF |
| `Identidade & Marca/` | Guia da marca, logótipos e paleta de cores |
| `.github/workflows/` | Publicação automática no GitHub Pages |

## Editar o conteúdo

- **Eventos:** `Site/js/events.js`. Cada evento tem data, hora, local, preço e link de inscrição, e as instruções estão no topo do ficheiro. Os eventos com data passam para o topo, o mais próximo fica em destaque e os que já passaram deixam de aparecer. Sem data, o site mostra "To be announced" / "A anunciar".
- **Textos:** `Site/js/i18n.js`, com uma secção `en` (inglês) e outra `pt` (português). Ao alterar um texto, altere-o nos dois idiomas.
- **Formulário de inscrição:** em `Site/js/config.js`, preencha `formEndpoint` com o endereço de um serviço de formulários (por exemplo, [Formspree](https://formspree.io)). Enquanto estiver vazio, o formulário convida a enviar uma mensagem pelo Instagram.

## Publicar no GitHub Pages

1. No GitHub, abra **Settings → Pages** e, em **Source**, escolha **GitHub Actions**.
2. Envie as alterações para o ramo `main`. O workflow **Publicar site no GitHub Pages** publica a pasta `Site` sempre que ela muda.
3. O progresso aparece no separador **Actions**. Para publicar sem alterações (por exemplo, se a primeira tentativa falhou porque o Pages ainda não estava ativo), abra o workflow e use **Run workflow**.

Se escolher **Deploy from a branch** (ramo `main`, pasta raiz), o link também funciona: o `index.html` da raiz encaminha para a pasta `Site`.

## Ver no computador

Abra `Site/index.html` no browser. Não é preciso instalar nada.
