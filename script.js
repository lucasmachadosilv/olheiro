const analises = [
    {
        nome: "Gabriel Barbosa",
        nacionalidade: "Brasileiro",
        pe: "Esquerdo",
        idade: 30,
        clube: "Santos FC (Cruzeiro)",
        posicao: "Centroavante",
        nota: 9,
        resumo: "Centroavante que é flecha e arco: ataca a última linha e também lança quem ataca, criando muitas chances. É frio na cara do gol, mas pode melhorar, e peca no uso da perna ruim.",
        pontosFortes: [
            "Ataca as costas do zagueiro fazendo o facão (diagonal nas costas da defesa).",
            "Roda bastante com bola pelo campo, não fica preso na área.",
            "Passe para quem ataca a profundidade: recebe e, em dois toques, lança o companheiro.",
            "Cria muitas chances, sendo arco ou flecha."
        ],
        pontosAMelhorar: [
            "Perna direita quase nula.",
            "Não é um Cabeceio: raros gols de cabeça.",
            "Bola parada: se posiciona fora da área ou da disputa aérea.",
            "Finalização: é frio na cara do gol, mas pode melhorar o aproveitamento."
        ],
        encaixe: "Rende mais num time relacional (jogadores próximos, tabelas e passes curtos) com proposição de jogo.",
        fonteStats: "Sofascore, Brasileirão 2026 encerrado (02/12)",
        stats: {
            gols: 16,
            jogos: 30,
            assistencias: 5,
            xg: 16.22,
            grandesChancesPerdidas: 16
        }
    },
    {
        nome: "Danilo Santos",
        clube: "Botafogo SAF",
        posicao: "Volante",
        resumo: "Um verdadeiro meio campista pulmão, qualidade tanto para defender quanto para atacar a área, se da bem sendo camisa 5 e camisa 8. Elite no Brasil."
    },
    {
        nome: "Arthur Dias",
        clube: "Athletico Paranaense",
        posicao: "Zagueiro",
        resumo: "Faz parte da nova geração de zagueiros, construtor e versátil. Pode atuar na lateral também, além de construir, é otimo destruidor também. Seguro e com muito potencial."
    }
];
const catalogo = document.querySelector("#catalogo");

for (let i = 0; i < analises.length; i++) {
catalogo.innerHTML += `
    <article class="card">
        <div class="foto">GB</div>
        <h2>${analises[i].nome}</h2>
        <p class="clube">${analises[i].clube}</p>
        <p class="posicao">${analises[i].posicao}</p>
        <p class="resumo">${analises[i].resumo}</p>
    </article>
`;
}


const botoes = document.querySelectorAll(".filtros button");
for (let i = 0; i < botoes.length; i++) {
    botoes[i].addEventListener("click", function () {
        for (let k = 0; k < botoes.length; k++) {
            botoes[k].classList.remove("ativo");
        }
        botoes[i].classList.add("ativo");
        const posicaoEscolhida = botoes[i].textContent;          
        catalogo.innerHTML = "";               
        for (let j = 0; j < analises.length; j++) {         
            if (analises[j].posicao === posicaoEscolhida || posicaoEscolhida === "Todas") {    
                catalogo.innerHTML += `
                <article class="card">
                <div class="foto">GB</div>
                <h2>${analises[j].nome}</h2>
                <p class="clube">${analises[j].clube}</p>
                <p class="posicao">${analises[j].posicao}</p>
                <p class="resumo">${analises[j].resumo}</p>
                </article>
`; 
            }
        }
        if (catalogo.innerHTML === "") {
            catalogo.innerHTML = "<p class='vazio'>Nenhum jogador encontrado para essa posição.</p>";
        }
    });
}
