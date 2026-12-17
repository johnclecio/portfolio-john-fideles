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

## Estrutura de pastas

src/
├── app/            # rotas e layout (App Router)
└── components/
    ├── Icons/      # componente base Icon e ícones SVG
    └── Navbar/     # barra de navegação (componente + CSS Module)

## Navegação

- Barra fixa: na parte de baixo no celular e no topo a partir de 768px
- Só ícones no celular; ícone e texto no desktop
- Texto continua acessível para leitores de tela no celular

## Fluxo de trabalho

- `main`: versão estável, de onde sai o deploy
- `develop`: integração do trabalho do dia a dia
- Cada tarefa tem sua branch, que sai da `develop` e volta por Pull Request
- Tarefas organizadas em issues e acompanhadas no GitHub Projects
- `main` protegida: sem push direto, sem push forçado e sem exclusão da branch

## Status

- [x] Estrutura inicial do projeto
- [x] Quadro no GitHub Projects
- [ ] Navbar responsiva com ícones (em andamento)
- [ ] Seções: Sobre Mim, Projetos, Habilidades e Contato
- [ ] Integração com a API do GitHub
- [ ] Deploy
- [ ] Otimização de performance (Lighthouse)