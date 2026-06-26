const botao = document.getElementById("btn");
const texto = document.getElementById("texto");

botao.addEventListener("click", () => {

    if (texto.style.display === "block") {
        texto.style.display = "none";
        botao.textContent = "Ler mais";
    } else {
        texto.style.display = "block";
        botao.textContent = "Ler menos";
    }

});