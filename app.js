let personas = [];

const inputNombre = document.getElementById('nombre');
const inputEdad = document.getElementById('edad');
const inputNota = document.getElementById('nota');
const button = document.getElementById('btnguardar');

button.addEventListener('click', function() {
    let nombre = inputNombre.value;
    let edad = parseInt(inputEdad.value);
    let nota = parseFloat(inputNota.value);

    personas.push({
    nombre: nombre,
    edad: edad,
    nota: nota
})

});
