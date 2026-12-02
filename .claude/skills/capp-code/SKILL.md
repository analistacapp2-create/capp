---
name: capp-code
description: Padrão da CAPP para escrever código de site (HTML, CSS e JavaScript), principalmente blocos para colar no Great Pages. Use sempre que for criar, alterar ou revisar código de site, landing page, seção, bloco, cabeçalho, rodapé, carrossel, animação, formulário ou vídeo de fundo para um cliente da CAPP ou para a própria CAPP.
---

# CAPP Code: código para sites no Great Pages

Quase todo código da CAPP é um **bloco** colado num elemento HTML do Great Pages. O Great Pages já monta a página (`<!DOCTYPE>`, `<html>`, `<head>`, `<body>`); o código só entra no meio dela, ao lado de outros blocos.

## 1. Primeiro, decidir o tipo de código

| Tipo | Quando | Estrutura |
|---|---|---|
| **Bloco** (padrão) | Seção, cabeçalho, rodapé, carrossel, página montada dentro do Great Pages, qualquer código para colar num elemento HTML | Fragmento: **sem** `<!DOCTYPE>`, `<html>`, `<head>`, `<body>`, `<meta>` e `<title>` |
| **Página inteira** | Só quando o pedido for uma página completa e independente (arquivo `.html` publicado fora do Great Pages, ou importado como documento inteiro) | Documento completo, com `<!DOCTYPE html>`, `<html lang="pt-BR">`, `<head>` e `<body>` (modelo na seção 3) |

Na dúvida, é bloco. Se o pedido for ambíguo de verdade, pergunte: "É um bloco para colar no Great Pages ou uma página inteira?"

## 2. Modelo de bloco

Ordem fixa: comentário de cabeçalho, fontes, `<style>`, HTML, `<script>`, garantia de execução.

```html
<!--
  [Cliente] | [Página] | [Nome do bloco]
  Great Pages: cole este código inteiro em um elemento HTML dentro do bloco [ID do bloco].
  Deixe o elemento visível também na versão mobile.
-->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&display=swap">

<style>
  #xx {
    --xx-cor: #6D9A38;
    --xx-texto: #1f2a17;
    font-family: 'Manrope', sans-serif;
    color: var(--xx-texto);
  }
  #xx *, #xx *::before, #xx *::after { box-sizing: border-box; }
  #xx .xx-titulo { font-size: clamp(28px, 4vw, 48px); margin: 0 0 16px; }
  @media (max-width: 760px) {
    #xx .xx-titulo { font-size: 28px; }
  }
  @media (prefers-reduced-motion: reduce) {
    #xx * { animation: none !important; transition: none !important; }
  }
</style>

<div id="xx">
  <section class="xx-secao">
    <h2 class="xx-titulo">Título real do cliente</h2>
  </section>
</div>

<script id="xx-script">
(function () {
  'use strict';
  var BLOCK_ID = ''; /* ID do bloco no Great Pages (b_...). Vazio = detecta sozinho */
  var root = document.getElementById('xx');
  if (!root || root.getAttribute('data-ready')) return;
  root.setAttribute('data-ready', '1');

  function init() {
    /* código do bloco */
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
</script>
<!-- Garantia: se o Great Pages inserir o código sem executar o script acima, esta imagem invisível o executa. -->
<img hidden alt="" src="data:," onerror="this.parentNode&amp;&amp;this.parentNode.removeChild(this);var r=document.getElementById('xx'),c=document.getElementById('xx-script');if(r&amp;&amp;c&amp;&amp;!r.getAttribute('data-ready')){var s=document.createElement('script');s.text=c.text;document.body.appendChild(s);}">
```

Troque `xx` pelo prefixo do cliente (seção 4). Bloco sem JavaScript não leva `<script>` nem a imagem de garantia.

## 3. Modelo de página inteira (só quando for o caso)

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>[Título da página] | [Cliente]</title>
  <meta name="description" content="[Descrição real, até 155 caracteres]">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&display=swap">
  <style>
    /* aqui pode estilizar html e body */
  </style>
</head>
<body>
  <!-- conteúdo -->
  <script>
  (function () { 'use strict'; /* ... */ })();
  </script>
</body>
</html>
```

## 4. Isolamento: o bloco não pode afetar o resto do site

A página do Great Pages tem outros blocos e o CSS do próprio construtor. Por isso:

- **Prefixo por cliente**, de 2 a 4 letras, usado em tudo: id raiz, classes, variáveis CSS, ids e nomes no JavaScript. Exemplos já em uso: `mg-` (MAGMA), `msz-` (Mari'Stela Zen). Se o cliente já tiver código no repositório, use o prefixo que ele já usa.
- **Todo o CSS começa pelo id raiz** (`#xx .xx-card`). Nunca estilize `html`, `body`, `*`, `:root`, `h1`, `p`, `a`, `img` ou `button` soltos. Em página inteira isso é permitido.
- Cores, fontes e medidas em variáveis `--xx-*` no início do `<style>`, para a equipe trocar sem caçar no código.
- `!important` só para vencer o estilo que o Great Pages coloca no próprio bloco (altura, largura, padding).
- JavaScript sempre dentro de `(function () { ... })();`, sem variáveis globais, com a trava `data-ready` para não rodar duas vezes.

## 5. Particularidades do Great Pages

**ID do bloco.** Cada bloco tem um id no formato `b_1234567_2_123456789012345678`. Ele aparece no editor do Great Pages e na inspeção do elemento no navegador. Coloque na constante `BLOCK_ID` (ou `BLOCO`) no início do script e no comentário de cabeçalho. Se o CSS mirar o próprio bloco, use o id direto: `#b_1234567_2_123456789012345678 { position: relative !important; }`.

**Altura fixa do bloco.** O Great Pages define uma altura no editor e corta o que passar dela. Para o bloco crescer com o conteúdo, use este trecho dentro do `init()`:

```js
var chain = (function () {
  var block = BLOCK_ID ? document.getElementById(BLOCK_ID) : null;
  var list = [], el = root.parentElement;
  while (el && el !== document.body && el !== document.documentElement) {
    list.push(el);
    if (block ? el === block : /^b_/.test(el.id || '')) return list;
    el = el.parentElement;
  }
  return [];
})();
function important(el, props) { for (var p in props) el.style.setProperty(p, props[p], 'important'); }
function unlock() {
  chain.forEach(function (el, i) {
    important(el, { height: 'auto', 'min-height': '0', 'max-height': 'none', width: '100%', 'max-width': 'none', overflow: 'visible', transform: 'none', padding: '0' });
    if (i < chain.length - 1) important(el, { position: 'relative', top: '0', left: '0', right: 'auto', bottom: 'auto', margin: '0' });
  });
}
unlock();
window.addEventListener('load', unlock);
```

**Validador do Great Pages.** Ao salvar, o Great Pages analisa como JavaScript tudo o que estiver entre as tags de script, **inclusive dentro de comentários HTML**. Então:
- nunca escreva a tag script por extenso em comentário HTML (escreva "o código abaixo", "o script");
- dentro do JavaScript, se precisar montar essa tag numa string, quebre: `'</scr' + 'ipt>'`.

**Script que não executa.** Em alguns casos o construtor insere o código sem rodar o script. A imagem de garantia do modelo resolve isso, junto com a trava `data-ready`.

**Mobile.** O elemento HTML precisa estar visível também na versão mobile do editor. Teste em 375 px de largura.

**Links.** Links entre páginas do mesmo site usam o endereço completo (ex: `https://marketing.agenciacapp.com.br/cliente/sobre`). WhatsApp: número numa constante no início do script e mensagem com `encodeURIComponent`:
`'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg)`.

## 6. Imagens, vídeos e bibliotecas

- **Imagens:** de preferência enviadas ao próprio Great Pages (`files.greatpages.com.br/...`), ou servidas de um repositório pelo jsDelivr (`https://cdn.jsdelivr.net/gh/analistacapp2-create/<repo>@main/<arquivo>`). Sempre com `alt` descritivo, e `loading="lazy"` fora da primeira dobra.
- **Vídeo de fundo:** arquivo comprimido (H.264, sem áudio, `faststart`), com link direto do repositório `capp` (`https://github.com/analistacapp2-create/capp/raw/refs/heads/main/<caminho>`). Crie o vídeo pelo script com `muted`, `playsinline`, `autoplay`, `loop` e `preload`, e chame `play()` de novo no `canplay` e no primeiro toque (iPhone). O modelo pronto está em `clientes/magma/site-greatpages/inicio/01-hero-video.html`.
- **Bibliotecas externas:** só se forem necessárias, de `cdn.jsdelivr.net` ou `cdnjs.cloudflare.com`, sempre com versão fixa (ex: `swiper@11.1.4`). Prefira JavaScript puro.

## 7. JavaScript

- `'use strict'`, `var` e `function` são o padrão da CAPP (compatível com qualquer navegador e com o validador). Os códigos que já rodam no Great Pages também usam sintaxe mais nova sem problema, então ela não é proibida. Se o cliente pedir compatibilidade máxima, valide com `--es5`.
- Nada de `document.write`, `alert` ou `console.log` esquecido.
- Observadores (`IntersectionObserver`, `MutationObserver`) com verificação de suporte: `if (window.IntersectionObserver) { ... } else { mostrar tudo }`.
- Textos editáveis pela equipe (números, mensagens, listas de cards) ficam em constantes ou num objeto de dados no início do script, nunca espalhados.

## 8. Textos e acessibilidade

- Textos do site em português do Brasil, sem travessão, "CAPP" sempre em maiúsculas.
- Nada de texto genérico de agência: use os dados reais do cliente. O que faltar fica marcado como `[FALTA: ...]` no próprio texto, nunca inventado.
- Títulos em ordem (`h2`, `h3`), botões com `<button>` ou `<a>` de verdade, contraste legível, foco visível (`:focus-visible`) e `prefers-reduced-motion` respeitado nas animações.

## 9. Validar antes de entregar

Rode o validador desta skill (fica em `scripts/validar.js`, na pasta desta skill; no repositório `capp`, em `.claude/skills/capp-code/scripts/validar.js`):

```bash
node scripts/validar.js arquivo.html
node scripts/validar.js --pagina pagina-inteira.html
node scripts/validar.js --es5 arquivo.html
```

O validador acusa como ERRO: `<!DOCTYPE>`, `<html>`, `<head>` ou `<body>` num bloco (ou a falta deles em página inteira), tag script dentro de comentário ou de string, e erro de sintaxe no JavaScript. Ele também avisa sobre CSS sem escopo, script fora de função isolada, imagem sem `alt` e biblioteca sem versão fixa. Corrija todo ERRO. Para cada AVISO, corrija ou explique por que é intencional.

Se puder, abra o arquivo num navegador (Playwright, em 1280 px e 375 px) e confira se nada quebrou.

## 10. Entrega

- Entregue sempre o **arquivo inteiro**, pronto para apagar o código antigo do bloco e colar o novo. Nunca só um trecho para a pessoa encaixar.
- Um arquivo por bloco. Nomes por página e ordem: `inicio/01-hero.html`, `inicio/02-solucoes.html`, `geral/cabecalho.html`, `geral/rodape.html`.
- No repositório `capp`, salve em `clientes/<cliente>/site-greatpages/` (ou `site/`, se for página inteira) e siga a skill `organizar-entregas-cliente`. O README da pasta diz onde colar cada arquivo, o ID do bloco e o que mudou.
- Na resposta, diga em uma linha onde colar (página, bloco e ID) e o que mudou.

## Checklist

- [ ] Tipo decidido: bloco sem `<!DOCTYPE>/<html>/<head>/<body>`, ou página inteira com eles
- [ ] Comentário de cabeçalho com cliente, página, bloco e ID
- [ ] Prefixo do cliente em id, classes e variáveis; CSS todo dentro do id raiz
- [ ] Script em função isolada, com trava `data-ready` e imagem de garantia
- [ ] Nenhuma tag script por extenso em comentário ou string
- [ ] Testado no mobile; animações respeitam `prefers-reduced-motion`
- [ ] Textos reais do cliente, sem travessão, sem clichê
- [ ] `node scripts/validar.js` sem ERRO
- [ ] Arquivo inteiro salvo na pasta do cliente e README atualizado
