let contador = 0;

const cuadro = document.getElementById("contador");

cuadro.addEventListener("click", () => {
    contador++;
    cuadro.textContent = contador;
});
