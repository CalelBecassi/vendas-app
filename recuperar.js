// Se o código do app não carregar (ex.: index.html antiga em cache pedindo um .js que mudou), recarrega a página
// uma vez. Arquivo comum (não módulo) e fora do bundle: precisa rodar mesmo quando o bundle falha.
// A marca na sessionStorage impede recarregar em laço se o problema for outro (ex.: sem internet).
(function () {
  var CHAVE = 'vendas.recarregouEm';
  var JANELA = 30000;

  function recarregar() {
    var agora = Date.now();
    var antes = 0;
    try { antes = Number(sessionStorage.getItem(CHAVE)) || 0; } catch (e) { /* storage bloqueado */ }
    if (agora - antes < JANELA) return;
    try { sessionStorage.setItem(CHAVE, String(agora)); } catch (e) { return; } // sem marca, não arrisca o laço
    location.reload();
  }

  window.addEventListener('error', function (ev) {
    var alvo = ev.target;
    if (alvo && alvo.tagName === 'SCRIPT' && alvo.type === 'module') recarregar();
  }, true);
})();
