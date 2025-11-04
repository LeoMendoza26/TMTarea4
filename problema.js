// Arreglo para guardar los libros leídos
let librosLeidos = [];

// Función para agregar un libro
function agregarLibro(titulo) {
  librosLeidos.push(titulo);
  console.log(`Has agregado el libro: "${titulo}"`);
}

// Función para mostrar todos los libros leídos
function mostrarLibrosLeidos() {
  console.log("Libros leídos:");

  if (librosLeidos.length === 0) {
    console.log("Aún no has leído ningún libro :(");
  } else {
    for (let i = 0; i < librosLeidos.length; i++) {
      console.log(`${i + 1}. ${librosLeidos[i]}`);
    }
  }
}
agregarLibro("Cien años de soledad");
agregarLibro("El Principito");
agregarLibro("Harry Potter y la piedra filosofal");

mostrarLibrosLeidos();
