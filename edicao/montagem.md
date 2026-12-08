# Montagem do fluxo de edição

Fase atual: 2 (entrevista) · Atualizado em 2026-12-08

## Onde fica tudo
- Montagem feita numa sessão do Claude Code na nuvem, guardada no repositório `capp` (branch `claude/happy-sagan-rpa88t`).
- Pasta de ferramentas (provisória): `edicao/` na raiz do repositório.
- Skills: `.claude/skills/` do repositório (carregam em toda sessão aberta no `capp`).

## Ambiente (sessão na nuvem)
- Sistema: Ubuntu 24.04, 4 núcleos, 15 GB · Python: 3.13 · FFmpeg: 6.1 · Node.js: 22 · Git: 2.43 · GPU: nenhuma
- Instalado nesta montagem: nada ainda

## Decisões
- Revisão: Premiere (entrega em arquivo de projeto)
- Tipo e formato: reels vertical 9:16 (1080×1920), sempre na taxa de quadros real do material. Brutos chegam nos dois formatos (horizontal para recortar e vertical). Vídeo de teste: ~90 s, compilado de bastidores com algumas falas e músicas, retrospectiva 2026. Vídeos horizontais longos ficam para depois.
- Pastas: projeto `projetos/AAAA-MM-DD_Nome/` com `Brutos/`, `Musica/`, `Assets/`, `Docs/`, `Renders/`, `_CLAUDE/`; ferramentas `edicao/`. Regra: **copiar** para o projeto só o que for usado; nunca mover nem renomear os arquivos originais (os da raiz ou os que já estão numa pasta própria). XML do Premiere com caminhos relativos à pasta do projeto (validar com arquivo de teste).
- Transcrição: —
- Notas faladas: —
- Animação: —
- Câmera: —
- Som: —
- Revisões: —
- Nomes: prefixo —; skill mestra —

## Perfil
- (ainda não criado)

## Fluxo aprovado
(ainda não definido)

## Skills escritas
- [ ] regras comuns

## Próximo passo
Decisão 3, pendente: como o projeto chega ao computador do Premiere; quais brutos entram no compilado. Depois: decisão 4 (transcrição).
