# Painel de Avanço · MILPLAN Engenharia

Painel para acompanhar ações da área: previsto x realizado por mês, por ação e por pessoa.

## Abas
- **Visão geral** – indicadores e gráficos. Filtros por pessoa e por ação (clicar numa barra também filtra).
- **Ações e previsto** – cadastro das ações, responsáveis e % acumulado previsto por mês.
- **Reportar avanço** – avanço (0–100) e comentário por ação e mês.
- **Pessoas** – cadastro de nome e cargo.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (ex.: `painel-avanco`).
2. Envie os arquivos desta pasta (`index.html`, `README.md`, `.nojekyll`, `assets/`).
   Pelo site: *Add file → Upload files* e arraste o conteúdo da pasta.
3. Vá em **Settings → Pages**, em *Source* escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em 1–2 minutos o painel estará em `https://SEU-USUARIO.github.io/painel-avanco/`.

## Onde ficam os dados
O GitHub Pages só hospeda a página; os dados ficam salvos **no navegador** de quem usa.
- Use **Exportar** para baixar um backup (`.json`).
- Use **Importar** para carregar esse arquivo em outro computador ou navegador.

O painel abre com dados de exemplo. Para começar do zero, exclua as ações e pessoas de exemplo.

## Observações
- Tudo está em um único arquivo (`index.html`), com o logo embutido. A pasta `assets/` guarda só uma cópia do logo original.
- A fonte (Inter) e a biblioteca de gráficos (Chart.js) são carregadas da internet.
