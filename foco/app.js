const form = document.querySelector("#form");
const campo = document.querySelector("#texto");
const lista = document.querySelector("#lista");

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const texto = campo.value.trim();
    if (texto === "") return;

    adicionar(texto);
    campo.value = "";
    campo.focus();
});

function adicionar(texto) {
    const item = document.createElement("li");

    const rotulo = document.createElement("label");
    const caixa = document.createElement("input");
    caixa.type = "checkbox";
    caixa.addEventListener("change", () => {
        item.classList.toggle("feita", caixa.checked);
    });
    rotulo.append(caixa, " " + texto);

    const remover = document.createElement("button");
    remover.type = "button";
    remover.className = "remover";
    remover.textContent = "Remover";
    remover.addEventListener("click", () => item.remove());

    item.append(rotulo, remover);
    lista.append(item);
}
