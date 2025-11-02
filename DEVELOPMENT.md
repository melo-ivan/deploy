
# DEVELOPMENT NOTES

- Arquivos minificados já incluídos (css/styles.min.css, js/script.min.js).
- Para pipeline real, configure:
  - cssnano / postcss para minificação de CSS
  - terser para minificação de JS
  - imagemin para compressão de imagens
- Sugestão de actions para CI/CD: build + deploy para GitHub Pages
