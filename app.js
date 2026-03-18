// pbtener los datos del localStorage
let personas = JSON.parse(localStorage.getItem('alumnos')) || [];

// constantes para conectar el js con el html
const inputNombre = document.getElementById('nombre');
const inputEdad = document.getElementById('edad');
const inputNota = document.getElementById('nota');
const button = document.getElementById('btnguardar');


//cuando el usuario hace click
button.addEventListener('click', function() {
    //obtener los datos del formulario
    let nombre = inputNombre.value;
    let edad = parseInt(inputEdad.value);
    let nota = parseFloat(inputNota.value);

//usamos push para agregar un nuevo objeto al array de personas
    personas.push({
    nombre: nombre,
    edad: edad,
    nota: nota
    });

    //guardamos el array actualizado en el localStorage

    localStorage.setItem('alumnos', JSON.stringify(personas));


  


});
