const libro = {
  informacion: {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    genero: "Realismo mágico"
  },
  disponibilidad: {
    copias: 20,
    prestados: 7,
    ubicacion: "Estante A3"
  },
  registro: {
    fechaPublicacion: "1967-05-30",
    fechaIngreso: "2024-01-15",
    ultimaRevision: "2025-06-01"
  }
};

console.log("Autor:", libro.informacion.autor);
let disponibles = libro.disponibilidad.copias - libro.disponibilidad.prestados;
console.log("Ejemplares disponibles:", disponibles);

libro.registro.ultimaRevision = new Date().toISOString().split("T")[0];

libro.informacion.genero = "Novela histórica";

const { titulo } = libro.informacion;
const { ubicacion } = libro.disponibilidad;

console.log("Título:", titulo);
console.log("Ubicación:", ubicacion);
console.log("Libro actualizado:", libro);
