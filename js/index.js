const botones = document.querySelectorAll('.filtros__boton');
const pelis = document.querySelectorAll('.peli');

// recorro todos los botones
botones.forEach(boton => {
    // a cada boton le agrego un escuchados de click
    boton.addEventListener('click', () => {
        // obtengo su atributo data-filtro
        const filtro = boton.dataset.filtro;

        // poner la clase filtros__boton--activo al boton que hayan pinchado
        // y a los demas quitarselo
        botones.forEach(b => b.classList.toggle('filtros__boton--activo', b === boton));

        // recorremos todas las pelis
        // y ocultamos siempre que el filtro sea distinto de "todas" y el genero no concuerde con el filtro
        pelis.forEach(p => {
            p.hidden = filtro !== 'todas' && p.dataset.genero !== filtro;
        });
    });
});