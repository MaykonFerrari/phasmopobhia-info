
document.addEventListener('DOMContentLoaded', function () {
    const itens = document.querySelectorAll('.piscada__item');

    const modal = document.getElementById('modal-piscada');
    const imagem = document.getElementById('modal-gif');
    const titulo = document.getElementById('modal-titulo');

    const autor = document.getElementById('modal-autor');
    const fonte = document.getElementById('modal-fonte');
    const licenca = document.getElementById('modal-licenca');
    const modificacoes = document.getElementById('modal-modificacoes');

    const fechar = document.getElementById('fechar-piscada');

    if (!modal) return;

    itens.forEach((item) => {
        item.addEventListener('click', function () {
            const gif = item.querySelector('img');

            titulo.textContent = item.dataset.nome;
            imagem.src = gif.src;
            imagem.alt = gif.alt;

            autor.textContent = item.dataset.autor;
            modificacoes.textContent = item.dataset.modificacoes;

            fonte.href = item.dataset.fonte;
            licenca.href = item.dataset.licencaUrl;
            licenca.textContent = item.dataset.licenca + ' ↗';

            modal.showModal();
        });
    });

    fechar.addEventListener('click', function () {
        modal.close();
    });

    modal.addEventListener('click', function (evento) {
        if (evento.target === modal) {
            modal.close();
        }
    });

    modal.addEventListener('close', function () {
        imagem.src = '';
    });
});
