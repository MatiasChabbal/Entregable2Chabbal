
const formulario = document.getElementById("formulario");
const listaUsuarios = document.getElementById("listaUsuarios");


formulario.addEventListener("submit", guardarUsuario);



function guardarUsuario() {


    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;

    const usuario = {
        nombre: nombre,
        edad: Number(edad)
    };

    const usuarios = obtenerUsuarios();

    usuarios.push(usuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    formulario.reset();

    mostrarUsuarios();
}


function obtenerUsuarios(){

    const datos = localStorage.getItem("usuarios");

    if(datos){
        return JSON.parse(datos);
    }

    return [];
}


function mostrarUsuarios(){

    listaUsuarios.innerHTML = "";

    const usuarios = obtenerUsuarios();

  
    usuarios.forEach(function(usuario, index){

        const li = document.createElement("li");

        li.textContent = usuario.nombre + " - " + usuario.edad;

   
        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", function(){
            eliminarUsuario(index);
        });

        li.appendChild(botonEliminar);

        listaUsuarios.appendChild(li);

    });

}


function eliminarUsuario(indice){

    const usuarios = obtenerUsuarios();

    const nuevosUsuarios = usuarios.filter(function(usuario, index){
        return index !== indice;
    });

    localStorage.setItem("usuarios", JSON.stringify(nuevosUsuarios));

    mostrarUsuarios();
}


function obtenerNombres(){

    const usuarios = obtenerUsuarios();

    const nombres = usuarios.map(function(usuario){
        return usuario.nombre;
    });

    console.log("Lista de nombres:", nombres);
}


mostrarUsuarios();