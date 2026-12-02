#!/usr/bin/env node
/*
  Validador de códigos CAPP para Great Pages.
  Uso:
    node validar.js arquivo.html [outro.html ...]           (bloco: padrão)
    node validar.js --pagina arquivo.html                   (página inteira)
    node validar.js --es5 arquivo.html                      (exige JavaScript ES5)
  Sai com código 1 se houver ERRO. AVISO não bloqueia.
  O ES5 é opcional: os códigos que já rodam no Great Pages usam sintaxe mais nova sem problema.
*/
'use strict';
var fs = require('fs');
var os = require('os');
var path = require('path');
var cp = require('child_process');

var args = process.argv.slice(2);
var modoPagina = false;
var exigirEs5 = false;
var arquivos = [];
args.forEach(function (a) {
  if (a === '--pagina') modoPagina = true;
  else if (a === '--es5') exigirEs5 = true;
  else arquivos.push(a);
});
if (!arquivos.length) {
  console.log('Uso: node validar.js [--pagina] [--es5] arquivo.html [...]');
  process.exit(2);
}

/* acorn (parser ES5 estrito) via npx, se houver rede; senão, checagem aproximada */
var acornCmd = null;
function temAcorn() {
  if (acornCmd !== null) return acornCmd;
  try {
    var teste = path.join(os.tmpdir(), 'capp-validar-teste.js');
    fs.writeFileSync(teste, 'var a = 1;');
    cp.execSync('npx --yes acorn@8.14.0 --ecma5 --silent "' + teste + '"', { stdio: 'ignore', timeout: 90000 });
    acornCmd = 'npx --yes acorn@8.14.0';
  } catch (e) { acornCmd = ''; }
  return acornCmd;
}

function linhaDe(texto, indice) { return texto.slice(0, indice).split('\n').length; }

/* remove comentários e strings para a checagem aproximada de sintaxe moderna */
function limparJs(js) {
  var out = '', i = 0, n = js.length;
  while (i < n) {
    var c = js[i], d = js[i + 1];
    if (c === '/' && d === '/') { while (i < n && js[i] !== '\n') i++; continue; }
    if (c === '/' && d === '*') { i += 2; while (i < n && !(js[i] === '*' && js[i + 1] === '/')) i++; i += 2; continue; }
    if (c === '"' || c === "'") {
      var q = c; out += '""'; i++;
      while (i < n && js[i] !== q) { if (js[i] === '\\') i++; if (js[i] === '\n') break; i++; }
      i++; continue;
    }
    if (c === '`') { out += '`'; i++; while (i < n && js[i] !== '`') { if (js[i] === '\\') i++; i++; } i++; continue; }
    out += c; i++;
  }
  return out;
}

var MODERNO = [
  [/\b(let|const)\s+[A-Za-z_$\[{]/, 'let/const (use var)'],
  [/=>/, 'arrow function (use function () {})'],
  [/`/, 'template string (concatene com +)'],
  [/\bclass\s+[A-Za-z_$]/, 'class'],
  [/\b(async|await)\b/, 'async/await'],
  [/\.\.\.[A-Za-z_$\[{(]/, 'spread/rest (...)'],
  [/\bfor\s*\(\s*(var\s+)?[A-Za-z_$]+\s+of\b/, 'for...of (use for ou forEach)'],
  [/\?\./, 'optional chaining (?.)'],
  [/\?\?/, 'nullish coalescing (??)']
];

var totalErros = 0;

arquivos.forEach(function (arq) {
  var html;
  try { html = fs.readFileSync(arq, 'utf8'); } catch (e) { console.log('ERRO ' + arq + ': não foi possível ler'); totalErros++; return; }
  var erros = [], avisos = [];
  function erro(l, m) { erros.push('  ERRO  linha ' + l + ': ' + m); }
  function aviso(l, m) { avisos.push('  AVISO linha ' + l + ': ' + m); }

  /* 1) Estrutura: bloco x página inteira */
  var tags = [[/<!doctype/i, '<!DOCTYPE>'], [/<html[\s>]/i, '<html>'], [/<head[\s>]/i, '<head>'], [/<body[\s>]/i, '<body>']];
  var semComentarios = html.replace(/<!--[\s\S]*?-->/g, function (m) { return m.replace(/[^\n]/g, ' '); });
  tags.forEach(function (t) {
    var m = t[0].exec(semComentarios);
    if (modoPagina && !m) erro(1, 'página inteira sem ' + t[1]);
    if (!modoPagina && m) erro(linhaDe(html, m.index), t[1] + ' em código de bloco. Só página inteira leva ' + t[1] + ' (use --pagina se for o caso)');
  });
  if (modoPagina && !/<meta[^>]+viewport/i.test(html)) erro(1, 'página inteira sem <meta name="viewport">');
  if (modoPagina && !/<html[^>]+lang=["']pt-BR/i.test(html)) aviso(1, 'use <html lang="pt-BR">');

  /* 2) Tag script dentro de comentário HTML (o validador do Great Pages quebra) */
  var reCom = /<!--([\s\S]*?)-->/g, mc;
  while ((mc = reCom.exec(html))) {
    if (/<\/?script/i.test(mc[1])) erro(linhaDe(html, mc.index), 'comentário HTML contém a tag script por extenso. Reescreva sem ela');
  }

  /* 3) JavaScript inline */
  var reScript = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi, ms, idx = 0;
  while ((ms = reScript.exec(semComentarios))) {
    var attrs = ms[1], js = ms[2], l0 = linhaDe(html, ms.index);
    if (/\bsrc\s*=/.test(attrs)) {
      if (!/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|unpkg\.com)/.test(attrs)) aviso(l0, 'script externo fora de CDN conhecida: ' + attrs.trim());
      else if (!/@\d|\/\d+\.\d+/.test(attrs)) aviso(l0, 'script externo sem versão fixa: ' + attrs.trim());
      continue;
    }
    if (/type\s*=\s*["']?(application\/(ld\+)?json|text\/template)/i.test(attrs) || !js.trim()) continue;
    if (/<\/script/i.test(js) || /<script/i.test(js)) erro(l0, 'texto "script" por extenso dentro do JavaScript. Quebre a string: \'</scr\' + \'ipt>\'');
    idx++;
    try { new Function(js); } catch (e) { erro(l0, 'erro de sintaxe no script ' + idx + ': ' + e.message); continue; }
    var cmd = exigirEs5 ? temAcorn() : '';
    if (!exigirEs5) {
      /* sem --es5: nada a exigir além da sintaxe válida */
    } else if (cmd) {
      var tmp = path.join(os.tmpdir(), 'capp-validar-' + process.pid + '-' + idx + '.js');
      fs.writeFileSync(tmp, js);
      try { cp.execSync(cmd + ' --ecma5 --silent "' + tmp + '"', { stdio: 'pipe', timeout: 60000 }); }
      catch (e) {
        var msg = String(e.stderr || e.stdout || e.message).split('\n')[0];
        var lm = /\((\d+):(\d+)\)/.exec(msg);
        erro(lm ? l0 + Number(lm[1]) - 1 : l0, 'não é ES5 (script ' + idx + '): ' + msg);
      }
      try { fs.unlinkSync(tmp); } catch (e2) {}
    } else {
      var limpo = limparJs(js);
      MODERNO.forEach(function (r) {
        var mm = r[0].exec(limpo);
        if (mm) erro(l0 + limpo.slice(0, mm.index).split('\n').length - 1, 'sintaxe moderna no script ' + idx + ': ' + r[1] + ' (aprox.)');
      });
    }
    if (!/^\s*(\/\*[\s\S]*?\*\/\s*|\/\/[^\n]*\n\s*)*\(?\s*function\s*\(/.test(js) && !/^\s*\(function/.test(js.replace(/\/\*[\s\S]*?\*\//g, '').trim())) {
      aviso(l0, 'script ' + idx + ' fora de uma função isolada (function () { ... })(); variáveis podem vazar para a página');
    }
  }

  /* divide "a, b" sem quebrar o que está entre parênteses, como :is(h2, h3) */
function dividirSeletores(sel) {
  var partes = [], nivel = 0, atual = '';
  for (var i = 0; i < sel.length; i++) {
    var c = sel[i];
    if (c === '(') nivel++;
    if (c === ')') nivel--;
    if (c === ',' && nivel === 0) { partes.push(atual); atual = ''; } else atual += c;
  }
  partes.push(atual);
  return partes;
}

  /* 4) CSS sem escopo (afeta o site inteiro do Great Pages) */
  var reStyle = /<style\b[^>]*>([\s\S]*?)<\/style>/gi, mst;
  var GLOBAL = /^(html|body|\*|:root|h[1-6]|p|a|img|div|section|span|ul|ol|li|button|input|textarea|select|form|header|footer|nav|main|video|table)\b/i;
  while ((mst = reStyle.exec(html))) {
    var css = mst[1].replace(/\/\*[\s\S]*?\*\//g, function (m) { return m.replace(/[^\n]/g, ' '); });
    var base = linhaDe(html, mst.index);
    var reRegra = /([^{}@;]+)\{/g, mr;
    while ((mr = reRegra.exec(css))) {
      var seletor = mr[1].trim();
      if (!seletor || /^(from|to|\d+%)/.test(seletor)) continue;
      dividirSeletores(seletor).forEach(function (s) {
        s = s.trim();
        if (GLOBAL.test(s)) aviso(base + css.slice(0, mr.index).split('\n').length - 1, 'seletor sem escopo "' + s + '". Prefixe com o id raiz do bloco (ex: #mg ' + s + ')');
      });
    }
  }

  /* 5) Imagens sem alt */
  var reImg = /<img\b[^>]*>/gi, mi;
  while ((mi = reImg.exec(html))) {
    if (!/\balt\s*=/.test(mi[0])) aviso(linhaDe(html, mi.index), '<img> sem alt');
  }

  console.log((erros.length ? 'ERRO ' : 'OK   ') + arq + (modoPagina ? ' (página inteira)' : ' (bloco)') + (avisos.length ? ' [' + avisos.length + ' aviso(s)]' : ''));
  erros.concat(avisos).forEach(function (m) { console.log(m); });
  totalErros += erros.length;
});

process.exit(totalErros ? 1 : 0);
