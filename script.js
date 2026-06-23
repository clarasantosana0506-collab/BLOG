const botoes = document.querySelectorAll("button");

botoes.forEach(function (botao) {

  let curtiu = false;

  botao.addEventListener("click", function () {

    let contador = botao.querySelector("span");

    if (curtiu === false) {
      contador.textContent++;
      curtiu = true;
    } else {
      contador.textContent--;
      curtiu = false;
    }

  });

});