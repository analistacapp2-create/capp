---
name: organizar-entregas-cliente
description: Padrão da CAPP para guardar códigos e materiais de clientes no repositório GitHub analistacapp2-create/capp. Use sempre que criar ou alterar código, site, bloco de Great Pages, landing page, script, automação, vídeo otimizado ou outro material para um cliente da CAPP, e sempre que for salvar, commitar ou enviar algo para o repositório capp.
---

# Organizar entregas por cliente (CAPP)

Tudo o que for criado para um cliente da CAPP fica no repositório `analistacapp2-create/capp`, dentro de `clientes/<cliente>/`. Nada de código solto na raiz e nada esquecido numa branch.

## 1. Estar no repositório certo

- Se a pasta atual não for o repositório `capp` (não existe `clientes/` nem este arquivo em `.claude/skills/`), clone `https://github.com/analistacapp2-create/capp` e trabalhe dentro dele.
- Crie uma branch para a tarefa: `claude/<cliente>-<assunto>` (ex: `claude/magma-pagina-contato`).

## 2. Achar ou criar a pasta do cliente

1. Liste `clientes/` e leia o título (`# Nome`) dos `README.md` para achar o cliente. Compare pelo nome comercial, sem acento e sem diferenciar maiúsculas.
2. Se o cliente ainda não tiver pasta, crie `clientes/<slug>/README.md` com o modelo da seção 6.

**Regra do slug:** nome comercial em minúsculas, sem acentos, espaços viram hífen, sem sufixos como LTDA. Exemplos: `arte-na-brasa`, `maristela-zen`, `demartini-mattje-advogados`, `posto-ferronatto`.

Pastas especiais:
- `clientes/capp-institucional/`: materiais da própria CAPP (site da agência, cases, divulgação).
- `clientes/_a-classificar/`: só para arquivos cujo cliente não se sabe. Pergunte ao usuário antes de usar.

## 3. Onde cada coisa entra

Dentro de `clientes/<slug>/`, crie só as subpastas que forem usadas:

| Subpasta | O que guarda |
|---|---|
| `site-greatpages/` | Blocos de código para colar no Great Pages, organizados por página (`inicio/`, `sobre/`, `contato/`, `geral/` para cabeçalho e rodapé) |
| `site/` | Site ou página completa (HTML, CSS, JS) fora do Great Pages |
| `landing-pages/<campanha>/` | Uma pasta por landing page ou campanha |
| `scripts/` | Scripts e utilitários (Python, JS, planilhas Apps Script) |
| `automacoes/` | Integrações e automações (webhooks, n8n, Zapier, GTM) |
| `midia/` | Vídeos, imagens e capas otimizados para uso em site |
| `docs/` | Roteiros, textos, briefings técnicos e anotações do projeto |

Toda subpasta de entrega tem um `README.md` (ou `LEIA-ME.md`) curto com:
- o que é cada arquivo e **onde colar ou publicar** (página, bloco, ID do bloco);
- URL de publicação, quando houver;
- o que mudou na última alteração;
- dependências externas (repositório de imagens, CDN, chave de API, sem colocar a chave em si).

## 4. Arquivos de mídia e links diretos

- Link direto de um arquivo do repositório: `https://github.com/analistacapp2-create/capp/raw/refs/heads/main/<caminho com espaços e acentos codificados>`. O link só funciona depois que o arquivo estiver na branch `main`.
- **Arquivos que já estão na raiz do repositório nunca são movidos, renomeados ou apagados.** Sites usam o link direto deles (ex: o `1109.mp4` é o vídeo do topo do site da MAGMA). Para organizar, registre o arquivo no `README.md` do cliente, na tabela "Arquivos deste cliente na raiz do repositório".
- Quando um código passar a usar o link de um arquivo, marque esse arquivo como **EM USO** no `README.md` do cliente, dizendo onde.
- Mídia nova vai para `clientes/<slug>/midia/` com nome descritivo, minúsculo e sem espaços (ex: `hero-1280.mp4`, `hero-capa.jpg`).
- O GitHub recusa arquivos acima de 100 MB e avisa acima de 50 MB. Vídeo para site deve ser comprimido antes, por exemplo:
  `ffmpeg -i entrada.mp4 -vf scale=1280:-2 -c:v libx264 -crf 26 -preset slow -an -movflags +faststart hero-1280.mp4`

## 5. Proibido

- Salvar código ou arquivo novo direto na raiz do repositório.
- Mover, renomear ou apagar arquivos existentes sem o usuário pedir explicitamente, depois de avisar quais links podem quebrar.
- Colocar no repositório senhas, tokens, chaves de API, dados de pagamento ou dados pessoais de clientes finais. O repositório pode ser público.
- Misturar dois clientes na mesma pasta.

## 6. Modelo do README do cliente

```markdown
# <Nome comercial do cliente>

Segmento: <segmento>

## Entregas nesta pasta

| Caminho | Descrição |
|---|---|
| `site-greatpages/` | <o que é, onde é publicado> |

## Arquivos deste cliente na raiz do repositório

Ficam na raiz de propósito: sites podem usar o link direto deles. Não mover nem renomear.

| Arquivo | Descrição | Link direto |
|---|---|---|
```

Ao terminar uma entrega, acrescente ou atualize a linha dela em "Entregas nesta pasta".

## 7. Commit e envio

- Mensagem de commit no padrão `<Cliente>: <o que mudou>` (ex: `MAGMA: razão social na página Contato`).
- Envie a branch (`git push -u origin <branch>`).
- A entrega só está guardada de verdade quando chega na `main`. Ao final, avise o usuário e, se ele concordar, abra o pull request para a `main`. Não deixe a entrega parada só numa branch.

## 8. Escrita

READMEs e mensagens em português do Brasil, sem travessão (use vírgula, dois-pontos ou parênteses) e sempre "CAPP" em maiúsculas.

## Checklist antes de dizer que terminou

- [ ] Arquivos dentro de `clientes/<slug>/<subpasta>/`, nada na raiz
- [ ] `README.md` da subpasta explica onde colar ou publicar
- [ ] `README.md` do cliente atualizado (entregas e arquivos EM USO)
- [ ] Nenhum segredo ou dado pessoal nos arquivos
- [ ] Nenhum arquivo existente movido, renomeado ou apagado
- [ ] Commit no padrão, branch enviada, usuário avisado sobre o pull request para a `main`
