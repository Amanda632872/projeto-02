// Objeto contendo todas as telas (passos) do jogo
const passos = {
    inicio: {
        texto: "Dentro de um livro da biblioteca da escola, eu descobri uma carta antiga sobre uma cidade perdida, escondida por riquezas e belezas naturais. A autora deixou algumas pistas. Para onde decidimos ir seguindo o mapa?",
        escolhas: [
            { texto: "Rio de Janeiro", proximo: "rio" },
            { texto: "Pernambuco", proximo: "pernambuco" }
        ]
    },
    rio: {
        texto: "Você desembarca no Rio de Janeiro. O mapa aponta para as florestas ao redor da cidade. O que você faz?",
        escolhas: [
            { texto: "Explorar a Floresta da Tijuca", proximo: "finalNormalRio" },
            { texto: "Procurar pistas na biblioteca local", proximo: "finalFracasso" }
        ]
    },
    pernambuco: {
        texto: "Você viaja para Pernambuco. O clima é quente e a pista aponta para o interior. Ao chegar perto de uma reserva densa, você encontra uma bifurcação:",
        escolhas: [
            { texto: "Seguir o curso do rio", proximo: "caverna" },
            { texto: "Subir a montanha de pedras", proximo: "finalNormalPernambuco" }
        ]
    },
    caverna: {
        texto: "Seguindo o rio, você encontra uma antiga ruína escondida atrás de uma cachoeira. Ao entrar, você encontra um altar de pedra antigo com inscrições misteriosas.",
        escolhas: [
            { texto: "Decifrar as inscrições", proximo: "verificarFinal" }
        ]
    },
    finalNormalRio: {
        texto: "Após dias caminhando pela Floresta da Tijuca, você encontra uma bela vista e algumas moedas antigas, mas a grande cidade perdida permanece um mistério. Fim da aventura!",
        escolhas: [{ texto: "Jogar Novamente", proximo: "inicio" }]
    },
    finalNormalPernambuco: {
        texto: "Do topo da montanha você vê uma paisagem linda, mas nenhum sinal da cidade. Suas provisões acabam e você decide voltar. Fim da aventura!",
        escolhas: [{ texto: "Jogar Novamente", proximo: "inicio" }]
    },
    finalFracasso: {
        texto: "Você passou tanto tempo lendo na biblioteca que outra equipe de exploradores achou as pistas antes de você. Fim de jogo!",
        escolhas: [{ texto: "Jogar Novamente", proximo: "inicio" }]
    },
    finalSecreto: {
        texto: "🌟 PARABÉNS! As inscrições abriram uma passagem secreta no chão! Você desceu e encontrou a Cidade Perdida de Ouro, intocada pelo tempo! Você se tornou o maior explorador da história! 🌟",
        escolhas: [{ texto: "Jogar Novamente", proximo: "inicio" }]
    }
};

// Histórico de escolhas para validar o final secreto
let escolhasDoJogador = [];

function carregarPasso(idPasso) {
    const passoAtual = passos[idPasso];
    
    // Se voltar pro início, limpa o histórico
    if (idPasso === 'inicio') {
        escolhasDoJogador = [];
    }

    // Atualiza o texto da tela
    document.getElementById('story-text').innerText = passoAtual.texto;
    
    // Limpa os botões anteriores
    const containerBotoes = document.getElementById('choices-container');
    containerBotoes.innerHTML = '';

    // Lógica especial de validação para a tela de transição do Final Secreto
    if (idPasso === 'verificarFinal') {
        // Checa se as escolhas anteriores foram exatamente as corretas
        const escolheuPernambuco = escolhasDoJogador.includes('Pernambuco');
        const escolheuRio = escolhasDoJogador.includes('Seguir o curso do rio');

        if (escolheuPernambuco && escolheuRio) {
            // Cria o botão padrão (que daria um final normal)
            criarBotao("Voltar para a cidade", "finalNormalPernambuco", false);
            // Revela o BOTÃO SECRETO!
            criarBotao("👁️ Entrar na Passagem Secreta", "finalSecreto", true);
        } else {
            // Caminho genérico caso caia aqui sem os requisitos
            criarBotao("Voltar para a cidade", "finalNormalPernambuco", false);
        }
        return;
    }

    // Cria os botões normais cadastrados no passo
    passoAtual.escolhas.forEach(escolha => {
        criarBotao(escolha.texto, escolha.proximo, false);
    });
}

function criarBotao(texto, proximoPasso, ehSecreto) {
    const containerBotoes = document.getElementById('choices-container');
    const botao = document.createElement('button');
    botao.innerText = texto;
    
    if (ehSecreto) {
        botao.classList.add('secret-btn');
    }

    botao.addEventListener('click', () => {
        // Salva o texto do botão clicado no histórico
        escolhasDoJogador.push(texto);
        // Avança para a próxima tela
        carregarPasso(proximoPasso);
    });

    containerBotoes.appendChild(botao);
}

// Inicia o jogo assim que a página carrega
window.onload = () => {
    carregarPasso('inicio');
};