
# Entrega IV — Versionamento, Acessibilidade e Deploy

## Resumo
Projeto final com implementação de práticas profissionais: GitFlow (branching), commits semânticos, WCAG 2.1 AA, otimização para produção e documentação.

## Estrutura do Repositório
```
/css
/js
/images
index.html
README.md
ACCESSIBILITY.md
DEVELOPMENT.md
```

## Como usar / Deploy
1. Clone o repositório.
2. `npm install` (se usar ferramentas de build).
3. `npm run build` -> gera /dist com arquivos minificados.
4. Deploy sugerido: GitHub Pages (branch `gh-pages`) ou Netlify/Vercel apontando para a pasta `/dist`.

## GitFlow (sugestão)
- `main` — código estável em produção
- `develop` — integração contínua
- `feature/*` — novas funcionalidades
- `release/*` — prepara versão para `main`
- `hotfix/*` — correções urgentes em `main`

## Commits semânticos (ex.)
```
feat(login): adicionar autenticação
fix(ui): corrigir contraste no footer
docs(readme): atualizar instruções de deploy
```

## Checklist de Entrega
- [x] Branching GitFlow documentado
- [x] Commits semânticos (exemplos)
- [x] WCAG 2.1 AA (navegação por teclado, leitores de tela, contraste)
- [x] Minificação de CSS/JS/HTML
- [x] Imagens otimizadas (placeholders incluídos)
- [x] README com instruções de deploy

