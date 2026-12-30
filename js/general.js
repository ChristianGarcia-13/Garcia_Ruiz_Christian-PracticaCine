const btnMenu = document.querySelector(".cabecera__boton");
const menu = document.querySelector("#menu");

// detectar si tengo boton de menu visible para cerrar el menu de primeras...
const btnEstaOculto = getComputedStyle(btnMenu).display == "none";
if (btnEstaOculto) {
    menu.classList.remove("oculto");
}

btnMenu.addEventListener("click", function() {
    menu.classList.toggle("oculto");
});