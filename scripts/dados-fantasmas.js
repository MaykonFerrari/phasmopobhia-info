const fantasmas = [
    {
        "nome": "Aswang",
        "descricao": "Conhecido por sua aceleração nas caçadas, alcançando a velocidade máxima em menos tempo.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            "Caça 90 segundos após incensá-lo.",
            "Caça depois de 25 segundos sem incensá-lo.",
            "Piscada normal.",
            "Passo inicial de 1,53m/s.",
            "Passo final de 2,52m/s.",
            "Drena 10% de sanidade ao interagir com algum tipo de evento.",
            "Em esconderijos oficiais, ele nunca irá entrar e a caçada será encerrada imediatamente."
        ]
    },
    {
        "nome": "Banshee",
        "descricao": "Conhecida por seus gritos únicos e sua obsessão por sua vítima específica, costuma perseguir seu alvo incansavelmente, ignorando os demais jogadores.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade do jogador alvo.",
            "Passo inicial padrão de 1,7m/s.",
            "Passo final padrão de 2,8m/s.",
            "Diferencial de drenagem com -15% de sanidade ao jogador alvo ao interagir com seu evento de grito.",
            "Caso o jogador alvo esteja fora da área de investigação, ela poderá seguir e matar outro jogador que esteja no mapa, porém a regra de iniciar a caçada continua levando em consideração a sanidade do jogador alvo e, caso mate, ela trocará o alvo.",
            "Será sempre do sexo feminino.",
            "Irá seguir seu alvo em qualquer lugar do mapa desde que ela esteja no mesmo andar que o jogador.",
            "Usando microfone parabólico ou gravador de som, tem 33% de chance de emitir seu grito."
        ]
    },
    {
        "nome": "Dayan",
        "descricao": "O Dayan é um fantasma agressivo que se torna mais perigoso ao observar suas vítimas. Quanto mais tempo você permanece por perto, maior o risco de ser caçado.",
        "caracteristicas": [
            "Caça com 65% ou menos de sanidade média geral ao ficar se movimentando a 10 metros dela.",
            "Caça com 50% ou menos de sanidade média geral ao ficar se movimentando a mais de 10 metros dela.",
            "Caça com 45% ou menos de sanidade média geral ao ficar imóvel no raio de 10 metros dela.",
            "Passo base de 1,2m/s somente se ficar parado dentro do raio de 10 metros dela.",
            "Passo máximo de 2,25m/s somente se ficar se movimentando dentro do raio de 10 metros dela.",
            "Passo padrão fora do raio de 10 metros dela.",
            "Não acelera quando estiver no campo de visão do jogador.",
            "Será sempre do sexo feminino."
        ]
    },
    {
        "nome": "Deildegast",
        "descricao": "Conhecido por sua velocidade inicial extremamente alta, o Deildegast perde velocidade conforme os jogadores interagem com os objetos do ambiente. Até mesmo os mortos podem ajudar a enfraquecê-lo.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            "Passo inicial de 3m/s.",
            "Passo final de 0,40m/s.",
            "A velocidade do passo diminui a cada interação com objetos diferentes do mapa, diminuindo 0,1m/s por interação.",
            "Não diminui a velocidade interagindo com objetos durante a caçada.",
            "Não acelera quando estiver no campo de visão do jogador.",
            "Quando o crucifixo é queimado, sua velocidade será resetada para a inicial.",
        ]
    },
    {
        "nome": "Demon / Demônio",
        "descricao": "Conhecido por ser extremamente agressivo, sua sede por caçar suas vítimas a qualquer momento o torna muito perigoso.",
        "caracteristicas": [
            "Caça com 70% ou menos de sanidade média geral.",
            "Caça 1 minuto após incensá-lo.",
            "Caça depois de 20 segundos sem incensá-lo.",
            "Tem a habilidade de iniciar uma caça a qualquer momento, independentemente da sanidade média geral.",
            "O raio de todos os crucifixos é aumentado em 50%."
        ]
    },
    {
        "nome": "Deogen",
        "descricao": "Conhecido por sempre achar seus alvos, é impossível se esconder dele. É extremamente rápido à distância, mas também extremamente lento próximo ao jogador.",
        "caracteristicas": [
            "Caça com 40% ou menos de sanidade média geral.",
            "Piscada um pouco mais lenta, semelhante ao Oni.",
            "Passo inicial de 3m/s acima de 5,32 metros do jogador.",
            "Passo final de 0,40m/s abaixo de 2,42 metros do jogador.",
            "Não acelera no campo de visão do jogador.",
            "Tem como evidência obrigatória a Spirit Box.",
            "Não tem como se esconder dele, ele sempre irá para o jogador, independentemente de onde estiver.",
            "Dentro de um raio de 1 metro do fantasma, há uma probabilidade de 33% de se ouvir uma respiração ofegante no Spirit Box."
        ]
    },
    {
        "nome": "Gallu",
        "descricao": "Com a capacidade de alternar entre três estados, torna-se agressivo ao ser confrontado e fraco após a caça.",
        "caracteristicas": [
            {
                "texto": "Possui três estados afetando o início da caça, sua velocidade e a duração do incenso.",
                "subcaracteristicas": [
                    "Em seu estado agressivo caça com 60% de sanidade média geral, possui um passo inicial de 1,96m/s e a cegueira dura 4 segundos.",
                    "Em seu estado normal caça com 50% de sanidade média geral, possui o passo inicial padrão de 1,7m/s e duração padrão da cegueira de 5 segundos.",
                    "Em seu estado enfraquecido caça com 40% ou menos de sanidade média geral, possui um passo inicial de 1,36m/s e duração da cegueira de 6 segundos."
                ]
            },
            "Passo final de 3,23m/s.",
            "No estado normal, quando um crucifixo é queimado, quando ele é incensado ou quando pisa no sal, entra no modo agressivo.",
            "Quando uma caça é finalizada, ele estará em seu modo enfraquecido.",
            "Quando está em seu estado enfraquecido, ao pisar no sal ou queimar um crucifixo, ele passa para o estado normal.",
            "No estado agressivo, ele não pisará no sal, e o raio de todos os crucifixos será reduzido em 2 metros, voltando ao estado normal após finalizar a caça.",
            "No estado enfraquecido o raio de todos os crucifixos será aumentado em 1 metro.",
            "No estado enfraquecido o efeito do incenso durará 6 segundos, no normal será de 5 segundos e no agressivo será de 4 segundos.",
        ]
    },
    {
        "nome": "Goryo",
        "descricao": "Por não ter uma habilidade especial, é extremamente difícil descartá-lo quando não há evidências em jogo.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            "Tem como evidência obrigatória o Projetor DOTS.",
            "Só poderá ser visto pelo DOTS por meio de uma câmera de vídeo, desde que nenhum jogador esteja dentro da mesma sala que o fantasma.",
            "Possui 66,7% de chance maior de ficar aparecendo no DOTS.",
            "Nunca mudará sua sala favorita e fará somente deslocamentos curtos."
        ]
    },
    {
        "nome": "Hantu",
        "descricao": "Conhecido por se fortalecer em ambientes frios, o que o torna perigoso, e pode ser facilmente percebido pela sua respiração congelante durante uma caça.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            {
                "texto": "Seus passos mudarão conforme a temperatura do cômodo em que ele estiver, independentemente de estar ou não no campo de visão do jogador.",
                "subcaracteristicas": [
                    ">= 15°C (59°F) = 1,4m/s",
                    "12-15°C (53,6-59°F) = 1,75m/s",
                    "9-12°C (48,2-53,6°F) = 2,1m/s",
                    "6-9°C (42,8-48,2°F) = 2,3m/s",
                    "3-6°C (37,4-42,8°F) = 2,4m/s",
                    "0-3°C (32-37,4°F) = 2,5m/s",
                    "<= 0°C (32°F) = 2,7m/s",
                ]
            },
            "Tem como evidência obrigatória a Temperatura Congelante.",
            "Incapaz de ligar o quadro de luz, porém terá o dobro de chance de desligá-lo.",
            "Quando o quadro estiver desligado ou quebrado, durante a caça ele ficará soltando um hálito congelante.",
        ]
    },
    {
        "nome": "Jinn",
        "descricao": "Fantasma que utiliza campos eletromagnéticos para se fortalecer, atingindo grandes velocidades e drenando a sanidade dos jogadores.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            {
                "texto": "Seus passos variam dependendo da condição atual do quadro de luz e da distância em relação ao jogador.",
                "subcaracteristicas": [
                    "Quadro de luz desligado será de 1,7m/s → 2,8m/s.",
                    "Quadro de luz ligado e mais de 3 metros de distância em relação ao jogador irá de 1,7m/s → 2,5m/s instantaneamente.",
                    "Quadro de luz ligado e menos de 3 metros de distância em relação ao jogador irá de 2,5m/s → 1,7m/s → 2,8m/s."
                ]
            },
            "Se o quadro de luz estiver ligado e o jogador estiver no mesmo cômodo que o fantasma ou num raio de 3 metros do fantasma, usará sua habilidade de drenar 25% de sanidade do jogador, gerando uma leitura EMF nível 2 ou 5 no quadro de luz.",
            "Incapaz de desligar o quadro de luz.",
        ]
    },
    {
        "nome": "Kormos",
        "descricao": "Conhecido pela cegueira e por ser extremamente sensível a sons para localizar os jogadores.",
        "caracteristicas": [
            "Caça com 70% de sanidade média geral caso o jogador esteja correndo na sua sala favorita.",
            "Caça com 50% ou menos de sanidade média geral.",
            {
                "texto": "Ele é cego, mas tem uma boa audição; se estiver imóvel no seu campo de visão, ele não vai aumentar a velocidade nem ir diretamente para o jogador.",
                "subcaracteristicas": [
                    "Andando em pé, ele escuta passos a 15 metros de distância.",
                    "Andando agachado, ele escuta passos a 10 metros de distância.",
                    "Correndo, ele escuta passos a 30 metros de distância."
                ]
            },
            "Ao detectar os passos do jogador, sua velocidade aumenta instantaneamente para 2,21 m/s e acelera progressivamente até 3,64 m/s, deslocando-se diretamente para o último local onde ouviu os passos."
        ]
    },
    {
        "nome": "Mare",
        "descricao": "Conhecido por gostar de ambientes escuros, inicia uma caçada mais cedo.",
        "caracteristicas": [
            "Caça entre 40% e 60% de sanidade média geral caso o cômodo em que ela está esteja com a luz desligada.",
            "Caça com 40% ou menos de sanidade média geral independentemente da condição de luz.",
            "Não tem capacidade de ligar nenhuma fonte de luz, porém consegue ligar o quadro de luz.",
            "Tem a habilidade de desligar instantaneamente o interruptor assim que o jogador o liga."
        ]
    },
    {
        "nome": "Moroi",
        "descricao": "Conhecido por se fortalecer pela sanidade dos jogadores, o que o torna mais rápido e perigoso.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            {
                "texto": "Seus passos fora de visão do jogador irão variar de acordo com a sanidade média geral:",
                "subcaracteristicas": [
                    ">= 45% = 1,5m/s",
                    "40%-45% = 1,58m/s",
                    "35%-40% = 1,66m/s",
                    "30%-35% = 1,75m/s",
                    "25%-30% = 1,83m/s",
                    "20%-25% = 1,95m/s",
                    "15%-20% = 2m/s",
                    "10%-15% = 2,08m/s",
                    "5%-10% = 2,16m/s",
                    "0%-5% = 2,25m/s",
                ]
            },
            "Passo final na linha de visão do jogador de 3,71m/s.",
            "Tem como evidência obrigatória o Spirit Box.",
            "Ao incensá-lo, a cegueira irá durar 7 segundos.",
            "Amaldiçoa o jogador caso seja escutado pelo Spirit Box, microfone direcional ou gravador de som, drenando sua sanidade mais rapidamente. A maldição acaba após o jogador ingerir remédio de sanidade."
        ]
    },
    {
        "nome": "Myling",
        "descricao": "Conhecido pelo seu silêncio durante caçadas, só será perceptível próximo ao jogador.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            "Seus passos são escutados em uma distância de 12 metros.",
            "Alcance de interferência eletrônica de 10 metros, caso seus passos sejam perceptíveis próximo a essa interferência.",
            "Mais frequente em gravador de som ou em um microfone parabólico."
        ]
    },
    {
        "nome": "Obake",
        "descricao": "Capaz de alterar sua forma durante a caça e deixar marcas incomuns, o que o torna mais fácil de identificar.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            "Tem como evidência obrigatória a Ultravioleta.",
            "Tem 25% de chance de não deixar digital.",
            "Pode deixar uma marca de mão com 6 dedos.",
            "Em interruptores, luminárias e controles remotos, pode deixar 2 impressões digitais.",
            "Em teclados ou portas de cela da prisão, pode deixar digitais com 5 dedos.",
            "Durante a caça fica mudando sua forma corporal, porém só muda para fantasmas do mesmo sexo."
        ]
    },
    {
        "nome": "Obambo",
        "descricao": "Um fantasma instável que fica alterando seu humor de tempos em tempos, afetando a investigação.",
        "caracteristicas": [
            {
                "texto": "Possui dois estados afetando o início da caça e sua velocidade.",
                "subcaracteristicas": [
                    "Em seu estado agressivo caça com 65% de sanidade média geral e possui um passo inicial de 1,95m/s.",
                    "Em seu estado calmo caça com 10% ou menos de sanidade média geral e possui um passo inicial de 1,44m/s."
                ],
            },
            "Passo final de 2,81m/s.",
            "Seu primeiro estado sempre será calmo, alterando a cada 2 minutos.",
            "Quando está caçando em seu modo agressivo, a duração da caça será reduzida em 20%."
        ]
    },
    {
        "nome": "Oni",
        "descricao": "Mais ativo em relação aos outros, o que torna alguns eventos perturbadores, drenando muita sanidade.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            "Durante a caça, possui uma piscada mais rápida, sendo visto praticamente durante todo o tempo.",
            "Incapaz de produzir airball durante a investigação.",
            "É mais ativo nos eventos paranormais.",
            "Colidir com o evento físico do fantasma irá drenar 20% da sanidade de quem encostou."
        ]
    },
    {
        "nome": "Onryo",
        "descricao": "Teme o fogo e se fortalece cada vez que o apaga.",
        "caracteristicas": [
            "Caça com 60% ou menos de sanidade média geral.",
            "Caso ele apague 3 formas de fogo, irá iniciar uma caça.",
            "Consegue apagar a mesma forma de fogo em um período de 20 segundos."
        ]
    },
    {
        "nome": "Phantom / Aparição",
        "descricao": "Capaz de perseguir o jogador a longas distâncias e de deixar um rastro próximo. É bastante tímido durante a caça.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            "Durante a caça, possui uma piscada mais lenta, podendo ser visto tarde demais.",
            "Nunca será possível capturar uma foto ou vídeo dele, não sendo visto na imagem, mas contabilizado para a mídia.",
            "Dentro de um raio de 5 metros do jogador, ao chegar ao destino, deixa uma leitura EMF nível 2 onde parou."
        ]
    },
    {
        "nome": "Poltergeist",
        "descricao": "Extremamente perturbador, arremessando objetos com maior frequência e força, sendo capaz de causar uma explosão de objetos.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            "Consegue arremessar 2 objetos ao mesmo tempo.",
            "Pode causar uma explosão de objetos caso tenha muitos objetos juntos.",
            "Lança objetos com mais força e mais longe.",
            "Cada objeto arremessado por ele drenará 2% de sanidade de quem estiver no mesmo cômodo.",
            "Habilidade de arremessar objetos mesmo quando está em um cômodo com luz ligada."
        ]
    },
    {
        "nome": "Raiju",
        "descricao": "Fortalecido por equipamentos eletrônicos próximos, fica mais rápido e inicia sua caçada mais cedo.",
        "caracteristicas": [
            "Caça com 65% ou menos de sanidade caso esteja próximo a um equipamento eletrônico.",
            "Caça com 50% ou menos de sanidade média geral caso não haja equipamento eletrônico próximo.",
            "Seu passo irá instantaneamente de 1,7m/s → 2,5m/s próximo a um equipamento eletrônico.",
            {
                "texto": "Proximidade em relação ao equipamento eletrônico para alterar o início da caçada e sua velocidade:",
                "subcaracteristicas": [
                    "Mapa pequeno = 6 metros",
                    "Mapa médio = 8 metros",
                    "Mapa grande = 10 metros"
                ]
            },
        ]
    },
    {
        "nome": "Revenant",
        "descricao": "Extremamente lento, mas se torna um dos mais rápidos ao descobrir a presença do jogador.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            {
                "texto": "Sua velocidade será afetada pela detecção via som / visão:",
                "subcaracteristicas": [
                    "Ao ver o jogador, detectar equipamentos eletrônicos ligados ou ouvir o jogador falar, sua velocidade será de 3m/s.",
                    "Fora do campo de visão, sem detectar nenhum equipamento eletrônico ligado ou sem ouvir o jogador falar, sua velocidade será de 1m/s."
                ]
            },
            {
                "texto": "Incensos de diferentes Tiers alteram o comportamento dele durante a caçada:",
                "subcaracteristicas": [
                    "Incenso Tier 1 = Reduz a velocidade dele para 1m/s",
                    "Incenso Tier 2 = Reduz a velocidade dele para 0,5m/s",
                    "Incenso Tier 3 = Paralisa completamente"
                ]
            },
        ]
    },
    {
        "nome": "Shade",
        "descricao": "O mais tímido de todos, não gostando de se mostrar para quem o procura.",
        "caracteristicas": [
            "Caça com 35% ou menos de sanidade média geral.",
            "Caso o jogador e o fantasma estejam no mesmo cômodo, nenhum evento paranormal será produzido.",
            "A taxa de sucesso para realizar um evento fantasmagórico aumenta 2% a cada ponto percentual da sanidade média geral.",
            "Ao fazer aparições naturais ou usar objetos amaldiçoados, tem maior probabilidade de se mostrar em sombra."
        ]
    },
    {
        "nome": "Spirit / Espírito",
        "descricao": "O mais comum de todos, não possuindo nenhuma habilidade ou comportamento especial.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            "Caça 3 minutos após incensá-lo.",
            "Caça depois de 25 segundos sem incensá-lo.",
            "Piscada normal."
        ]
    },
    {
        "nome": "Thaye",
        "descricao": "Envelhece ao longo da investigação: começa ativo e rápido e vai ficando mais lento e menos agressivo.",
        "caracteristicas": [
            "Caça com 75% ou menos de sanidade média geral.",
            {
              "texto": "A velocidade dele muda de acordo com o quanto ele envelhece durante a investigação:",
              "subcaracteristicas": [
                "0 (inicial) = 2,75m/s",
                "1 = 2,57m/s",
                "2 = 2,4m/s",
                "3 = 2,22m/s",
                "4 = 2,05m/s",
                "5 = 1,87m/s",
                "6 = 1,7m/s",
                "7 = 1,52m/s",
                "8 = 1,35m/s",
                "9 = 1,17m/s",
                "10 = 1m/s",
                "Observação: a idade mostrada no Tabuleiro Ouija indica somente que ele está envelhecendo, pois cada nível aumenta de 1 a 4 na idade dele.",
              ]  
            },
            "Para que ele envelheça, é necessário estar na mesma sala ou a até 3 metros de distância dele. Haverá uma tentativa 1 minuto depois de abrir a porta de saída; as outras tentativas serão feitas entre 1 e 2 minutos se houver jogadores próximos e, caso não haja, a cada 30 segundos.",
            "Único que terá alteração na idade do Tabuleiro Ouija."
        ]
    },
    {
        "nome": "The Mimic / O Mímico",
        "descricao": "O mais temido e perigoso que há, seu comportamento é imprevisível e você nunca estará seguro.",
        "caracteristicas": [
            "Caça com 100% ou menos de sanidade média geral.",
            "Caça 1 minuto após incensá-lo.",
            "Caça depois de 20 segundos sem incensá-lo.",
            "Possui qualquer tipo de piscada.",
            "Sua velocidade será baseada na do fantasma que ele está imitando no momento da caçada.",
            "Sempre haverá orb fantasma, mesmo configurado como 0 evidências.",
            "Consegue imitar praticamente qualquer fantasma, limitando-se apenas às evidências que não são dele."
        ]
    },
    {
        "nome": "The Twins / Os Gêmeos",
        "descricao": "São imprevisíveis, pois podem realizar interações em locais diferentes e alternar entre caçadas mais rápidas ou mais lentas.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            {
                "texto": "Sua velocidade irá depender de qual gêmeo irá realizar a caçada:",
                "subcaracteristicas": [
                    "Lento = 1,5m/s → 2,47m/s",
                    "Rápido = 1,9m/s → 3,13m/s"
                ]
            },
            "Habilidade de iniciar uma caçada natural sob um crucifixo.",
            "Pode realizar dupla interação simultaneamente em locais diferentes."
        ]
    },
    {
        "nome": "Wraith / Espectro",
        "descricao": "Capaz de se teletransportar aos investigadores, dificultando seu rastreamento.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            "Nunca pisará em sal.",
            "Habilidade de se teletransportar ao jogador e gerar uma leitura de EMF nível 2 no local do teletransporte e com uma pequena chance de deixar uma leitura EMF nível 5."
        ]
    },
    {
        "nome": "Yokai",
        "descricao": "Sensível à voz dos investigadores, inicia a caçada mais cedo; em contrapartida, é extremamente surdo durante a caçada.",
        "caracteristicas": [
            "Caça com 80% ou menos de sanidade média geral se ficar falando dentro de 2,5 metros dele.",
            "Caça com 50% ou menos de sanidade média geral.",
            "Tem péssima audição, sendo capaz de ouvir o jogador apenas quando está dentro do raio de 2,5 metros dele."
        ]
    },
    {
        "nome": "Yurei",
        "descricao": "É conhecido pela sua habilidade de manipular portas.",
        "caracteristicas": [
            "Caça com 50% ou menos de sanidade média geral.",
            "Ao incensá-lo, ficará preso dentro da sua sala favorita por 90 segundos.",
            "Sua habilidade é fechar a porta de uma vez e drenar 15% da sanidade do jogador que está no raio de 7,5 metros.",
            "É impossível agarrar qualquer tipo de porta quando ele está se movimentando.",
            "O único que consegue interagir com a porta principal."
        ]
    },
];