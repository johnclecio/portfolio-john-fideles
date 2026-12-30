# portfolio-john-fideles

Portfólio profissional de desenvolvedor front-end feito com Next.js, com projetos da EBAC e estatísticas de linguagens via API do GitHub.

> 🚧 Em desenvolvimento.

## Tecnologias

- Next.js (App Router)
- React
- TypeScript
- ESLint
- CSS Modules
- Ícones do Lucide (SVG, adaptados em componentes próprios)

## Como rodar localmente

Pré-requisitos: Node.js (versão LTS recente) e Git.

```bash
git clone https://github.com/johnclecio/portfolio-john-fideles.git
cd portfolio-john-fideles
npm install
npm run dev
```

Depois, abra http://localhost:3000 no navegador.




## Rotas

| Rota | Página |
|---|---|
| `/` | Início |
| `/sobre` | Sobre Mim |
| `/projeto` | Projetos |
| `/habilidade` | Habilidades |
| `/contato` | Contato |

> O conteúdo das páginas ainda é provisório.

## Estrutura de pastas

```
    └── components/
        ├── Icons/           # componente base Icon e ícones SVG
        ├── Navbar/          # barra de navegação (componente + CSS Module)
        ├── Sobre/
        ├── Projetos/
        ├── Habilidades/
        ├── Contato/
        ├── Logo/            # logo JF em SVG (componente + CSS Module)
        ├── JanelaCodigo/    # janela de código estilo macOS (componente + CSS Module)
        └── FotoArco/        # foto em arco reutilizável, recebe a foto por props
    public/
    ├── eu.png               # foto com fundo transparente
    ├── eu-arco.png          # foto em arco da Home
    ├── sobre.webp           # foto de braços cruzados do Sobre Mim, fundo transparente
    └── icons/               # selos de tecnologias (SVG)
```

## Navegação

- Barra fixa no layout, presente em todas as páginas
- Embaixo no celular e no topo a partir de 768px
- Só ícones no celular; ícone e texto no desktop
- Texto acessível para leitores de tela no celular
- Logo JF em SVG com nome em gradiente; no celular, só o símbolo
- Tema dark e fontes futuristas (Orbitron nos títulos e links, Space Grotesk no texto)

## Página inicial (Home)
- Hero com nome em degradê, cargo e botões (Ver Projetos, GitHub, LinkedIn)
- Foto em arco com borda degradê e selo circular </> no canto
- Janela de código estilo macOS como fundo atrás da foto, com objeto developer
- Selos flutuantes de tecnologias (Next.js, Java, Python, HTML) em ciclo de animação: juntam no centro, espalham e flutuam
- Frase de efeito centralizada
- Fundo futurista global (nebulosa roxa/azul + grade holográfica), herdado por todas  as páginas
- Favicon JF em degradê roxo

## Página Sobre Mim (em andamento)
- Título com palavra em degradê e sublinhado em onda SVG nas cores do tema
- Frase de apresentação com destaque em azul
- Foto de braços cruzados em arco, usando o componente FotoArco (o mesmo da Home, com foto própria via props)
- Layout em grid: texto à esquerda e foto à direita no desktop, empilhado no celular
- Seção Sonhos profissionais iniciada

## Fluxo de trabalho

- `main`: versão estável, de onde sai o deploy
- `develop`: integração do trabalho do dia a dia
- Cada tarefa tem sua branch, que sai da `develop` e volta por Pull Request
- Tarefas organizadas em issues e acompanhadas no GitHub Projects
- `main` protegida: sem push direto, sem push forçado e sem exclusão da branch

## Status

- [x] Estrutura inicial do projeto
- [x] Quadro no GitHub Projects
- [x] Navegação entre páginas (navbar responsiva com ícones)
- [x] Logo JF, tema dark e fontes futuristas
- [x] Navbar: item ativo e efeito de vidro
- [x] Foto em arco com borda degradê e selo circular </> no canto, via componente reutilizável FotoArco
- [ ] Conteúdo das páginas: Sobre Mim, Projetos, Habilidades e Contato
- [ ] Integração com a API do GitHub
- [ ] Deploy
- [ ] Otimização de performance (Lighthouse)

- [ ] Conteúdo do Sobre Mim (em andamento: abertura, foto e seção de sonhos)
- [ ] Conteúdo das páginas: Projetos, Habilidades e Contato