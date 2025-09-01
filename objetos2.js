const perfilUsuario = {
  informacionPersonal: {
    nombre: "Carlos Pérez",
    edad: 28,
    email: "carlos.perez@example.com",
  },
  preferencias: {
    idioma: "español",
    notificaciones: true,
    tema: "oscuro",
    extra: "datoTemporal"
  },
  estadisticas: {
    fechaRegistro: "2023-05-10",
    ultimoAcceso: "2025-08-20",
    numeroSesiones: 45,
  }
};

perfilUsuario.preferencias.idioma = "inglés";

delete perfilUsuario.preferencias.extra;

const { email } = perfilUsuario.informacionPersonal;
const { idioma } = perfilUsuario.preferencias;

console.log("Información personal:", perfilUsuario.informacionPersonal);
console.log("Preferencias:", perfilUsuario.preferencias);
console.log("Estadísticas:", perfilUsuario.estadisticas);

console.log("Email:", email);
console.log("Idioma:", idioma);

console.log("Perfil actualizado:", perfilUsuario);
