// Project: MeuFinanceiro
// File: theme-init.js
// Developed By: Diego Oliveira
// Last Modified: 2026-12-10
// Copyright (c) 2026. All rights reserved.

// Aplica o tema ANTES da primeira pintura. Se isto rodasse dentro do React (em efeito ou até
// no render), a página apareceria clara por um instante e escureceria em seguida.
//
// POR QUE É UM ARQUIVO E NÃO UM BLOCO INLINE NO index.html: a CSP de produção
// (firebase.json) usa `script-src 'self'`, que barra script inline. Inline funcionava no
// servidor de desenvolvimento, que não tem CSP, e quebrava só no ar — falha silenciosa e
// invisível em teste local. Liberar 'unsafe-inline' enfraqueceria a CSP inteira, e fixar o
// hash do bloco voltaria a quebrar em silêncio no dia em que alguém editasse estas linhas.
//
// Carregado por <script src> SEM defer nem type="module": os dois adiariam a execução para
// depois do parse, que é exatamente o que este arquivo existe para evitar.
(function () {
  try {
    var salvo = localStorage.getItem("meufinanceiro_theme_v1") || "system";
    var escuro = salvo === "dark" || (salvo === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", escuro ? "dark" : "light");
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
