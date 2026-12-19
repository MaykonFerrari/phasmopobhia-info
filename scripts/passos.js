
document.addEventListener('DOMContentLoaded', function () {
    const slider = document.getElementById('velocidade');
    const saida = document.getElementById('velocidade__valor');
    const botao = document.getElementById('btn-ouvir');

    const condicoes = document.querySelectorAll('input[name="condicao"]');

    if (!slider || !saida || !botao) return;

    const arquivos = {
        normal: {
            audio: '/audios/passos_todas_velocidades.mp3',
            indice: '/audios/indice_velocidades.txt'
        },

        bloodmoon: {
            audio: '/audios/passos_lua_de_sangue.mp3',
            indice: '/audios/indice_lua_de_sangue.txt'
        },

        '150' : {
            audio: '/audios/passos_velocidade_150.mp3',
            indice: '/audios/indice_velocidade_150.txt'
        }
    };

    const multiplicadores = { normal: 1, bloodmoon: 1.15, '150': 1.5};
    const rotulos = { bloodmoon: '+15%', '150': '150%' };
    const limites = {
        normal: ['0,40', '3,71'],
        bloodmoon: ['0,46', '4,27'],
        '150': ['0,60', '5,57']
    };

    const audio = new Audio();

    let velocidades = [];
    let condicaoCarregada = null;
    let carregamento = null;

    let inicioDoTrecho = 0;
    let fimDoTrecho = 0;
    let tocando = false;
    let temporizadorLoop = null;

    function obterCondicao() {
        const valor = document.querySelector('input[name="condicao"]:checked')?.value;

        return arquivos[valor] ? valor : 'normal';
    }

    async function carregarIndice(condicao) {
        const resposta = await fetch(arquivos[condicao].indice);

        if (!resposta.ok) {
            throw new Error(
                `Não foi possível carregar ${arquivos[condicao].indice}`
            );
        }

        const texto = await resposta.text();
        const linhas = texto.split(/\r?\n/);
        const dados = [];

        for (const linha of linhas) {
            const correspondencia = linha.match(
                /^\s*(\d{1,2}):(\d{2}(?:[.,]\d+)?)\s*\|\s*([\d.,]+)\s*m\/s(?:\s*\|\s*([\d.,]+)\s*m\/s)?/i
            );

            if (!correspondencia) continue;

            const segundos =
                Number(correspondencia[1]) * 60 +
                Number(correspondencia[2].replace(',', '.'));

            const textoVelocidade =
                condicao !== 'normal' && correspondencia[4]
                    ? correspondencia[4]
                    : correspondencia[3];

            const velocidade = Number(
                textoVelocidade.replace(',', '.')
            );

            dados.push([segundos, velocidade]);
        }

        if (!dados.length) {
            throw new Error(
                `Nenhuma velocidade encontrada em ${arquivos[condicao].indice}`
            );
        }

        return dados;
    }

    async function prepararCondicao(condicao) {
        if (
            condicaoCarregada === condicao &&
            velocidades.length > 0
        ) {
            return;
        }

        if (carregamento) {
            await carregamento;

            if (
                condicaoCarregada === condicao &&
                velocidades.length > 0
            ) {
                return;
            }
        }

        carregamento = (async () => {
            const novosDados = await carregarIndice(condicao);

            audio.pause();
            audio.src = arquivos[condicao].audio;

            audio.load();

            await new Promise((resolve, reject) => {
                if (audio.readyState >= 1) {
                    resolve();
                    return;
                }

                audio.addEventListener(
                    'loadedmetadata',
                    resolve,
                    { once: true }
                );

                audio.addEventListener(
                    'error',
                    reject,
                    { once: true }
                );
            });

            velocidades = novosDados;
            condicaoCarregada = condicao;
        })();

        try {
            await carregamento;
        } finally {
            carregamento = null;
        }
    }

    function atualizar() {
        const min = Number(slider.min);
        const max = Number(slider.max);
        const valor = Number(slider.value);

        const condicao = obterCondicao();

        const velocidadeMinima = document.getElementById('velocidade_minima');
        const velocidadeMaxima = document.getElementById('velocidade_maxima');
        const velocidadePadrao = valor === 1.7 ? '  (padrão) ' : '';

        velocidadeMinima.textContent = `Velocidade mínima: ${limites[condicao][0]} m/s`;
        velocidadeMaxima.textContent = `Velocidade máxima: ${limites[condicao][1]} m/s`;

        const velocidadeFinal = valor * multiplicadores[condicao];

        const porcentagem =
            ((valor - min) / (max - min)) * 100;

        slider.style.setProperty('--pct', porcentagem + '%');

        if (condicao !== 'normal') {
            saida.innerHTML =
               `<span class="velocidade_original">(${valor.toFixed(2).replace('.', ',')}${velocidadePadrao} m/s)</span>` +
                `<span class="velocidade_${condicao}"> ${rotulos[condicao]}: ${velocidadeFinal.toFixed(2).replace('.', ',')} m/s</span>`;
        } else {
            saida.textContent =
                valor.toFixed(2).replace('.', ',') + ' m/s' + velocidadePadrao;
        }
    }

    function encontrarVelocidade(valor) {
        return velocidades.reduce((anterior, atual) => {
            return Math.abs(atual[1] - valor) <
                Math.abs(anterior[1] - valor)
                ? atual
                : anterior;
        });
    }

    function verificarFim() {
        if (!tocando) return;

        if (audio.currentTime >= fimDoTrecho - 0.03) {
            audio.currentTime = inicioDoTrecho;
        }
    }

    function iniciarLoop() {
        pararLoop();
        temporizadorLoop = setInterval(verificarFim, 15);
    }

    function pararLoop() {
        if (temporizadorLoop !== null) {
            clearInterval(temporizadorLoop);
            temporizadorLoop = null;
        }
    }

    function pararAudio() {
        audio.pause();

        tocando = false;

        slider.disabled = false;

        botao.textContent = 'Ouvir passos';

        pararLoop();
    }

    slider.addEventListener('input', atualizar);

    condicoes.forEach((radio) => {
        radio.addEventListener('change', () => {
            pararAudio();
            atualizar();
        });
    });

    botao.addEventListener('click', async function () {

        if (tocando) {
            pararAudio();
            return;
        }

        botao.disabled = true;
        botao.textContent = 'Carregando...';

        try {
            const condicao = obterCondicao();

            await prepararCondicao(condicao);

            const velocidadeOriginal = Number(slider.value);

            const velocidadeProcurada = velocidadeOriginal * multiplicadores[condicao];

            const trecho = encontrarVelocidade(velocidadeProcurada);

            const indice = velocidades.indexOf(trecho);

            inicioDoTrecho = trecho[0];

            fimDoTrecho = indice < velocidades.length - 1
                ? velocidades[indice + 1][0]
                : audio.duration;

            audio.currentTime = inicioDoTrecho;

            await audio.play();

            tocando = true;

            slider.disabled = true;

            botao.textContent =
                'Parar passos (' +
                trecho[1].toFixed(2).replace('.', ',') +
                ' m/s)';

            iniciarLoop();

        } catch (erro) {
            console.error(
                'Erro ao preparar ou reproduzir os passos:',
                erro
            );

            pararAudio();

        } finally {
            botao.disabled = false;
        }
    });

    audio.addEventListener('ended', pararAudio);
    atualizar();
});
