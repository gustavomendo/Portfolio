# Portfolio — Gustavo Mendo

Site pessoal de apresentação: quem sou, o que sei fazer, o que construí e como me contactar.
Construído em HTML, CSS e JavaScript puros — sem framework, sem build, sem dependências a instalar.

**Online:** https://gustavomendo.github.io/Portfolio/

## Tecnologias

| Camada | O que é usado |
|---|---|
| Marcação | HTML5 semântico, uma única página com secções ancoradas |
| Estilo | CSS3 — custom properties, grid, flexbox, `clamp()`, `prefers-color-scheme` |
| Comportamento | JavaScript sem bibliotecas — `IntersectionObserver`, `requestAnimationFrame` |
| Tipografia | Inter (texto e títulos) e JetBrains Mono (labels e números), via Google Fonts |
| Publicação | GitHub Pages, através de GitHub Actions |

## Estrutura

```
Portfolio/
├── index.html      # todo o conteúdo do site
├── styles.css      # design system + estilos de todas as secções
├── main.js         # navegação, reveal ao scroll, contadores, formulário
└── .github/
    └── workflows/
        └── static.yml   # deploy automático para GitHub Pages
```

## Como correr localmente

Não há passo de compilação. Basta servir a pasta:

```bash
python -m http.server 5051
```

E abrir http://127.0.0.1:5051. Abrir o `index.html` diretamente no browser também funciona,
mas servir por HTTP aproxima-se mais do ambiente real.

## Design

O sistema visual é monocromático com **um** acento, definido em custom properties no topo do
`styles.css`. Mudar a identidade do site é mudar essas variáveis, não os componentes.

| Variável | Papel |
|---|---|
| `--bg`, `--bg-alt`, `--surface`, `--surface-2` | fundos e superfícies |
| `--border`, `--border-strong` | hairlines e contornos |
| `--text`, `--text-muted`, `--text-dim` | hierarquia de texto |
| `--accent`, `--accent-soft` | destaque pontual: foco, badge, dot ativo, barra de progresso |

O tema claro e escuro é automático: segue o `prefers-color-scheme` do sistema. O bloco
`@media (prefers-color-scheme: dark)` só redefine as variáveis — nenhum componente tem cores
próprias fora do sistema.

## Secções

`#hero` · `#sobre` · `#areas` · `#projetos` · `#experiencia` · `#formacao` · `#contacto`

## Como editar o conteúdo

| Para alterar | Onde |
|---|---|
| Projetos | `index.html`, blocos `<article class="project-row">` — duplicar um bloco, atualizar `.project-number`, nome, descrição, tags e links |
| Destaque de uma tag | classe `tag accent` em vez de `tag` |
| Áreas de interesse/competências | `index.html`, blocos `.area-row` — cada um tem um estado (`status-prática`, `status-formacao` ou `status-aprender`), sem percentagens inventadas |
| Experiência profissional | `index.html`, secção `#experiencia`, blocos `.timeline-item` — a entrada mais recente fica em primeiro |
| Formação académica | `index.html`, secção `#formacao`, mesma estrutura de `.timeline-item` |
| Contacto | `index.html`, secção `#contacto` — apenas email, LinkedIn e GitHub; não há formulário |

## Acessibilidade e desempenho

- `prefers-reduced-motion` desliga animações e transições para quem o tenha ativo.
- Sem JavaScript, todo o conteúdo `.reveal` fica visível por omissão (a classe `.js`, adicionada por um script inline no `<head>`, é que ativa o efeito de revelação).
- Foco visível em todos os elementos interativos (`:focus-visible`) e link de salto para o conteúdo (`.skip-link`).
- O menu mobile usa `aria-expanded` e fecha com `Escape`.
- Zero dependências de terceiros a carregar, além dos ficheiros de fonte.

## Contacto

Não existe formulário de contacto — propositadamente, para não mostrar uma confirmação falsa
sem backend a enviar nada. Os canais reais são o email, o LinkedIn e o GitHub, listados na
secção `#contacto`.

## Deploy

Qualquer `push` para `main` dispara o workflow `.github/workflows/static.yml`, que publica a
raiz do repositório no GitHub Pages. Também pode ser corrido à mão no separador *Actions*.
