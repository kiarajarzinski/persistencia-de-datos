import express from "express";
import fs from "fs";

const app = express();

app.use(express.static("public"));
app.use(express.json());

const archivoDatos = "estudiantes.json";

// Función para leer datos de forma segura
function leerDatos() {
  if (!fs.existsSync(archivoDatos)) return {};
  const texto = fs.readFileSync(archivoDatos, "utf-8");
  return texto.trim() === "" ? {} : JSON.parse(texto);
}

// Ruta para obtener solo los alumnos del usuario que consulta (por su IP)
app.get("/api/estudiantes", (req, res) => {
  const ipCliente = req.ip;
  const todosLosDatos = leerDatos();
  
  // Enviamos solo lo que pertenece a esa IP
  const Estudiantes = todosLosDatos[ipCliente] || [];
  res.json(Estudiantes);
});

// Ruta para guardar un alumno en el grupo de esa IP
app.post("/api/estudiantes", (req, res) => {
  const ipCliente = req.ip;
  const nuevoEstudiante = req.body;
  const todosLosDatos = leerDatos();

  // Si esa IP no tiene alumnos, creamos su lista
  if (!todosLosDatos[ipCliente]) {
    todosLosDatos[ipCliente] = [];
  }

  todosLosDatos[ipCliente].push(nuevoEstudiante);

  // Guardamos todo el objeto actualizado en el archivo
  fs.writeFileSync(archivoDatos, JSON.stringify(todosLosDatos, null, 2));
  
  res.json({ mensaje: "Guardado correctamente" });
});

// Importante: '0.0.0.0' permite que se conecten desde otras IPs (celulares, etc.)
app.listen(3000, () => {
  console.log(" Servidor corriendo en http://localhost:3000");
});