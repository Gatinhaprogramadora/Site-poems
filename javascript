const textos = {
    poemas: `
        <b>Exemplo de poema:</b><br><br>
        "Nas terras douradas de Pelican Town,<br>
        eu deixo versos plantados no chão."
    `,
    cartas: `
        <b>Carta de exemplo:</b><br><br>
        "Querido viajante, que cada estação traga uma colheita de paz."
    `,
    outros: `
        <b>Outras escrituras aparecerão aqui!</b>
    `
};

function showTab(tab) {
    document.getElementById("content").innerHTML = textos[tab];
}

function mostrarMensagemHome() {
    document.getElementById("content").innerHTML = `
        <b>Mensagem:</b><br><br>
        "Oii, essas são minhas pequenas escrituras."
    `;
}


/* ---------------------------------------------------
   🔒 BLOQUEIOS DE COPIAR / COLAR / INSPECIONAR / ETC
   (MAS PERMITINDO CLICAR NA CASINHA NORMALMENTE)
------------------------------------------------------ */

function isHomeButton(target) {
    return target.closest(".home-button") !== null;
}

// Bloqueia botão direito (exceto casinha)
document.addEventListener("contextmenu", event => {
    if (!isHomeButton(event.target)) {
        event.preventDefault();
    }
});

// Bloqueia CTRL + C, V, X, S, U — casinha continua normal
document.addEventListener("keydown", function (e) {
    if (
        (e.ctrlKey && ["c", "v", "x", "u", "s"].includes(e.key.toLowerCase()))
    ) {
        e.preventDefault();
    }
});

// Bloqueia arrastar texto (exceto casinha)
document.addEventListener("dragstart", event => {
    if (!isHomeButton(event.target)) {
        event.preventDefault();
    }
});

// Bloqueia seleção de texto (exceto casinha)
document.addEventListener("selectstart", event => {
    if (!isHomeButton(event.target)) {
        event.preventDefault();
    }
});

// Bloqueia copiar / cortar / colar
document.addEventListener("copy", event => event.preventDefault());
document.addEventListener("cut", event => event.preventDefault());
document.addEventListener("paste", event => event.preventDefault());
