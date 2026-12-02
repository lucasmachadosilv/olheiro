const analises = [{ nome: "Gabriel Barbosa", clube: "Santos FC (Cruzeiro)", posicao: "Centroavante", resumo: "Um camisa 9 raro no futebol, sua movimentação e faro de gol são T1 do Brasil, peca na fragilidade com a perna não dominante." }, { nome: "Danilo Santos", clube: "Botafogo SAF", posicao: "volante", resumo: "Um verdadeiro meio campista pulmão, qualidade tanto para defender quanto para atacar a área, se da bem sendo camisa 5 e camisa 8. Elite no Brasil." }, { nome: "Arthur Dias", clube: "Athletico Paranaense", posicao: "zagueiro", resumo: "Faz parte da nova geração de zagueiros, construtor e versátil. Pode atuar na lateral também, além de construir, é otimo destruidor também. Seguro e com muito potencial." }];
console.log(analises.length);
const catalogo = document.querySelector("#catalogo");

for (let i = 0; i < analises.length; i++) {
catalogo.innerHTML += `
    <article class="card">
        <div class="foto">GB</div>
        <h2>${analises[i].nome}</h2>
        <p>${analises[i].clube}</p>
        <p>${analises[i].posicao}</p>
        <p>${analises[i].resumo}</p>
    </article>
`;
}