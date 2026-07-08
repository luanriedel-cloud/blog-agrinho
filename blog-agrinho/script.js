let curtidas = 10;
let curtiu = false;

function alternarCurtida() {
    const btn = document.getElementById("btn-curtir");
    const contador = document.getElementById("contador");
    const textoBtn = document.getElementById("texto-btn");

    if (!curtiu) {
        curtidas++;
        curtiu = true;
        btn.classList.add("curtido");
        textoBtn.innerText = "Curtido!";
    } else {
        curtidas--;
        curtiu = false;
        btn.classList.remove("curtido");
        textoBtn.innerText = "Curtir";
    }

    contador.innerText = curtidas;
}
