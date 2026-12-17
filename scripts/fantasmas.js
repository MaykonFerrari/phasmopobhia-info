const lista = document.querySelector("#lista-fantasmas");
const busca = document.querySelector("#busca");
const contador = document.querySelector("#contador");

function normalizar(texto) {
    return texto
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .toLocaleLowerCase("pt-BR");
}

function renderizarFantasmas() {
    const termo = normalizar(busca.value.trim());
    const encontrados = fantasmas.filter((fantasma) => {
        const caracteristicasTexto = fantasma.caracteristicas.map((item) => {
            if (typeof item === "string") {
                return item;
            }
            return [
                item.texto,
                ...(item.subcaracteristicas || [])
            ].join(" ");
        });
        const texto = normalizar([
            fantasma.nome,
            ...caracteristicasTexto
        ].join(" "));
        return texto.includes(termo);
    });
    contador.textContent = `${encontrados.length} REGISTRO${encontrados.length === 1 ? "" : "S"}`;
    lista.innerHTML = encontrados.length
        ? encontrados.map((fantasma) => `
            <article class="ghost-card">
                <div class="ghost-top">
                    <h3>${fantasma.nome}</h3>
                    <span class="ghost-number">${String(fantasmas.indexOf(fantasma) + 1).padStart(2, "0")}</span>
                </div>
                <p class="ghost-description">${fantasma.descricao}</p>
                <h4>${fantasma.caracteristicas.length} CARACTERÍSTICAS REGISTRADAS</h4>
                <ul class="caracteristicas">
                    ${fantasma.caracteristicas.map((item) => {
                        if (typeof item === "string") {
                            return `<li>${item}</li>`;
                        }
                        return `
                            <li>
                                ${item.texto}

                                <ul class="sublista">
                                    ${(item.subcaracteristicas || []).map((sub) => `
                                        <li>${sub}</li>
                                    `).join("")}
                                </ul>
                            </li>
                        `;
                    }).join("")}
                </ul>
            </article>
        `).join("")
        : '<p class="empty">Nenhum fantasma encontrado. Tente outro nome.</p>';
}
busca.addEventListener("input", renderizarFantasmas);

renderizarFantasmas();