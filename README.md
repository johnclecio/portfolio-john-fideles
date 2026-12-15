# portfolio-john-fideles

Portfólio profissional de desenvolvedor front-end feito com Next.js, com projetos da EBAC e estatísticas de linguagens via API do GitHub.

> 🚧 Em desenvolvimento.

## Tecnologias

- Next.js (App Router)
- React
- TypeScript
- ESLint

## Como rodar localmente

Pré-requisitos: Node.js (versão LTS recente) e Git.

```bash
git clone https://github.com/johnclecio/portfolio-john-fideles.git
cd portfolio-john-fideles
npm install
npm run dev
```

Depois, abra http://localhost:3000 no navegador.

## Fluxo de trabalho

- `main`: versão estável, de onde sai o deploy
- `develop`: integração do trabalho do dia a dia
- Cada tarefa tem sua branch, que sai da `develop` e volta por Pull Request
- Tarefas organizadas em issues e acompanhadas no GitHub Projects

## Status

- [x] Estrutura inicial do projeto
- [ ] Seções: Sobre Mim, Projetos, Habilidades e Contato
- [ ] Integração com a API do GitHub
- [ ] Deploy
- [ ] Otimização de performance (Lighthouse)