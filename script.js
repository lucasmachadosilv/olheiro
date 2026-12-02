const analises = [{ nome: "Gabriel Barbosa", clube: "Santos FC (Cruzeiro)", posicao: "Centroavante", resumo: "Um camisa 9 raro no futebol, sua movimentação e faro de gol são T1 do Brasil, peca na fragilidade com a perna não dominante." }];
console.log(analises[0]);
const catalogo = document.querySelector("#catalogo");
catalogo.innerHTML = `
    <article class="card">
        <div class="foto">GB</div>
        <h2>${analises[0].nome}</h2>
        <p>${analises[0].clube}</p>
        <p>${analises[0].posicao}</p>
        <p>${analises[0].resumo}</p>
    </article>
`;