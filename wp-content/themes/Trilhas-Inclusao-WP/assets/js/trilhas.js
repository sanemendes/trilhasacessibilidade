/*!
 * Trilhas da Inclusão – comportamento das páginas
 * Substitui scripts.js (sem dependência de jQuery/Bootstrap JS).
 * - Alto contraste e tamanho do texto, com estado anunciado a leitores de tela
 * - Caixas de transcrição/referências com aria-expanded
 * - Inicialização segura do VLibras
 */
(function () {
  'use strict';

  var raiz = document.documentElement;
  var armazenamento = (function () {
    try {
      var k = '__teste__';
      window.localStorage.setItem(k, k);
      window.localStorage.removeItem(k);
      return window.localStorage;
    } catch (e) {
      return null; // navegação privada, file:// em alguns navegadores etc.
    }
  })();

  function ler(chave) { return armazenamento ? armazenamento.getItem(chave) : null; }
  function gravar(chave, valor) { if (armazenamento) armazenamento.setItem(chave, valor); }
  function remover(chave) { if (armazenamento) armazenamento.removeItem(chave); }

  // Aplica as preferências salvas (contraste e tamanho do texto)
  if (ler('contraste') === 'true') raiz.classList.add('dark-mode');
  var fonteSalva = parseInt(ler('fonte'), 10);
  if (fonteSalva === 16) remover('fonte');
  else if (fonteSalva) raiz.style.fontSize = fonteSalva + 'px';

  // Região "ao vivo" para anunciar mudanças de fonte
  var aviso;
  function anunciar(texto) {
    if (!aviso) return;
    aviso.textContent = '';
    window.setTimeout(function () { aviso.textContent = texto; }, 50);
  }

  function iniciar() {
    aviso = document.createElement('div');
    aviso.className = 'visually-hidden';
    aviso.setAttribute('role', 'status');
    aviso.setAttribute('aria-live', 'polite');
    document.body.appendChild(aviso);

    if (raiz.classList.contains('dark-mode')) document.body.classList.add('contraste');

    // ---- Alto contraste
    document.querySelectorAll('.contraste-button').forEach(function (botao) {
      botao.setAttribute('aria-pressed', String(raiz.classList.contains('dark-mode')));
      botao.addEventListener('click', function () {
        var ativo = raiz.classList.toggle('dark-mode');
        document.body.classList.toggle('contraste', ativo);
        gravar('contraste', String(ativo));
        document.querySelectorAll('.contraste-button').forEach(function (b) {
          b.setAttribute('aria-pressed', String(ativo));
        });
      });
    });

    // ---- Tamanho do texto (10px a 20px, passo 2px – mesmos limites do original)
    function tamanhoAtual() { return parseInt(ler('fonte'), 10) || 16; }
    function aplicarFonte(px) {
      raiz.style.fontSize = px + 'px';
      if (px === 16) remover('fonte'); else gravar('fonte', String(px));
      anunciar('Tamanho do texto: ' + Math.round(px / 16 * 100) + '%');
    }
    document.querySelectorAll('.font-size-button-small').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = tamanhoAtual();
        if (t > 10) aplicarFonte(t - 2); else anunciar('O texto já está no menor tamanho');
      });
    });
    document.querySelectorAll('.font-size-button-large').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = tamanhoAtual();
        if (t < 20) aplicarFonte(t + 2); else anunciar('O texto já está no maior tamanho');
      });
    });

    // ---- Transcrições e referências (expandir/retrair)
    document.querySelectorAll('.box-transcricao').forEach(function (box) {
      var botao = box.querySelector('button[aria-controls]');
      if (!botao) return;
      var painel = document.getElementById(botao.getAttribute('aria-controls'));
      var seta = botao.querySelector('img');
      if (!painel) return;

      // Conteúdo curto: não precisa de botão nem do degradê
      if (painel.scrollHeight < 150) {
        painel.classList.add('expandida');
        botao.hidden = true;
        return;
      }

      botao.addEventListener('click', function () {
        var abrir = botao.getAttribute('aria-expanded') !== 'true';
        botao.setAttribute('aria-expanded', String(abrir));
        painel.classList.toggle('expandida', abrir);
        if (seta) seta.classList.toggle('rotated', abrir);
      });
    });

    // ---- Link "Ir para o conteúdo": garante o foco no destino em todos os navegadores
    var pular = document.getElementById('pularConteudo');
    if (pular) {
      pular.addEventListener('click', function () {
        var alvo = document.getElementById('conteudo');
        if (alvo) window.setTimeout(function () { alvo.focus(); }, 0);
      });
    }
  }

  // ---- VLibras: só inicializa se o script do serviço carregou
  window.addEventListener('load', function () {
    if (window.VLibras && typeof window.VLibras.Widget === 'function') {
      try { new window.VLibras.Widget('https://vlibras.gov.br/app'); } catch (e) { /* serviço indisponível */ }
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
