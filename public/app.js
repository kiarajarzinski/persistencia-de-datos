// Obtenemos datos del localStorage
let personas = JSON.parse(localStorage.getItem('alumnos')) || [];

// Constantes para conectar el JS con el HTML
const inputNombre = document.getElementById('nombre');
const inputEdad = document.getElementById('edad');
const inputNota = document.getElementById('nota');
const button = document.getElementById('btnguardar');
const lista = document.getElementById('listaAlumnos');

// Función para mostrar la lista de alumnos 
function mostrarAlumnos() {
    // ORDENAR: Se hace todo dentro del mismo .sort
    personas.sort((a, b) => {
        if (b.nota !== a.nota) {
            return b.nota - a.nota; // Ordena por nota de mayor a menor
        }
        return a.nombre.localeCompare(b.nombre); // Si la nota es igual, ordena por nombre
    });

    // Limpiar la lista antes de mostrarla
    lista.innerHTML = '';

    // renderizamos cada alumno en la lista
    personas.forEach(alumno => {
        const p = document.createElement('p');
        p.textContent = `Nombre: ${alumno.nombre} | Edad: ${alumno.edad} | Nota: ${alumno.nota}`;
        lista.appendChild(p); // Usamos 'lista' que es tu constante
    });
}

// Cuando el usuario hace click
button.addEventListener('click', function() {
    let nombre = inputNombre.value;
    let edad = parseInt(inputEdad.value);
    let nota = parseFloat(inputNota.value);

    // Usamos push para agregar un nuevo objeto al array
    if (nombre && !isNaN(nota)) {
        personas.push({
            nombre: nombre,
            edad: edad,
            nota: nota
        });

        // Guardamos en el localStorage
        localStorage.setItem('alumnos', JSON.stringify(personas));

        // Limpiar campos
        inputNombre.value = '';
        inputEdad.value = '';
        inputNota.value = '';

        mostrarAlumnos(); 
    } else {
        alert("Completa los campos correctamente.");
    }
});   

// Mostrar alumnos al cargar la página
mostrarAlumnos();