(function () {
    var CHAVE = 'zoomTexto';
    var MIN = 80;
    var MAX = 150;
    var PASSO = 10;
    var PADRAO = 100;
    var raiz = document.documentElement;

    function limitar(v) {
        return Math.min(MAX, Math.max(MIN, v));
    }

    function lerSalvo() {
        try {
            var v = parseInt(localStorage.getItem(CHAVE), 10);
            return isNaN(v) ? PADRAO : limitar(v);
        } catch (e) {
            return PADRAO;
        }
    }

    function salvar(v) {
        try {
            localStorage.setItem(CHAVE, String(v));
        } catch (e) {}
    }

    var atual = lerSalvo();

    raiz.style.fontSize = atual + '%';

    function atualizarBotoes() {
        var menos = document.getElementById('zoom-menos');
        var mais = document.getElementById('zoom-mais');
        var reset = document.getElementById('zoom-reset');
        if (!menos || !mais || !reset) return;
        menos.disabled = atual <= MIN;
        mais.disabled = atual >= MAX;
        reset.textContent = atual + '%';
    }

    function definir(v) {
        atual = limitar(v);
        raiz.style.fontSize = atual + '%';
        salvar(atual);
        atualizarBotoes();
    }

    document.addEventListener('DOMContentLoaded', function () {
        var menos = document.getElementById('zoom-menos');
        var mais = document.getElementById('zoom-mais');
        var reset = document.getElementById('zoom-reset');
        if (!menos || !mais || !reset) return;

        menos.addEventListener('click', function () { definir(atual - PASSO); });
        mais.addEventListener('click', function () { definir(atual + PASSO); });
        reset.addEventListener('click', function () { definir(PADRAO); });
        atualizarBotoes();
    });
})();
