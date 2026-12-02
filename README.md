# CAPP: códigos e materiais de clientes

## Como está organizado

- `clientes/<cliente>/`: uma pasta por cliente, com os códigos criados (sites, blocos do Great Pages, scripts, mídia otimizada) e um `README.md` que lista as entregas e os arquivos daquele cliente.
- `clientes/capp-institucional/`: materiais da própria CAPP (site, cases, divulgação).
- `clientes/_a-classificar/`: arquivos cujo cliente ainda não foi confirmado.
- Raiz: vídeos, catálogos e áudios enviados antes desta organização. **Ficam na raiz de propósito**, porque sites usam o link direto deles. Cada um está listado no `README.md` do cliente correspondente.

## Clientes

| Pasta | Cliente |
|---|---|
| [arte-na-brasa](clientes/arte-na-brasa) | Arte na Brasa Gourmet |
| [capp-institucional](clientes/capp-institucional) | CAPP (institucional e cases) |
| [convip](clientes/convip) | Convip |
| [demartini-mattje-advogados](clientes/demartini-mattje-advogados) | Demartini & Mattje Advogados |
| [ervateira-valerio](clientes/ervateira-valerio) | Ervateira Valério |
| [femate](clientes/femate) | FEMATE |
| [fernando-multimarcas](clientes/fernando-multimarcas) | Fernando Multimarcas |
| [garibotti](clientes/garibotti) | Garibotti |
| [guilherme-furst](clientes/guilherme-furst) | Dr. Guilherme Fürst |
| [lumbre-parrilla](clientes/lumbre-parrilla) | Lumbre Parrilla |
| [magma](clientes/magma) | MAGMA Projetos e Licenciamentos |
| [mania-de-comer](clientes/mania-de-comer) | Mania de Comer Alimentos |
| [maristela-zen](clientes/maristela-zen) | Mari'Stela Zen |
| [miotto](clientes/miotto) | Miotto Alimentos |
| [natufolha](clientes/natufolha) | Erva-mate Natufolha |
| [pincelao](clientes/pincelao) | Pincelão |
| [posto-ferronatto](clientes/posto-ferronatto) | Posto Ferronatto |
| [premium-engenharia-automacao](clientes/premium-engenharia-automacao) | Premium Engenharia e Automação |
| [tomari-restaurante](clientes/tomari-restaurante) | Tomari Restaurante |
| [tritec](clientes/tritec) | Tritec Materiais Elétricos |
| [warm-toalheiros-termicos](clientes/warm-toalheiros-termicos) | Warm Toalheiros Térmicos |
| [_a-classificar](clientes/_a-classificar) | Cliente não confirmado |

## Padrão para novas entregas

O Claude Code segue duas skills neste repositório:

- [`organizar-entregas-cliente`](.claude/skills/organizar-entregas-cliente/SKILL.md): onde guardar cada entrega e como documentar.
- [`capp-code`](.claude/skills/capp-code/SKILL.md): como escrever o código de site (blocos do Great Pages em HTML, CSS e JavaScript), com validador em `.claude/skills/capp-code/scripts/validar.js`.
