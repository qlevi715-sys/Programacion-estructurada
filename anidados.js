const estudiante = {
    nombre: "Juan",
    apellido: "Cruz",
    edad: "27 años",
    direccion: {
        pais: "El Salvador",
        calle: "Los Almedros",
        numCasa:27
    }
}

//Acceso al objeto
console.log(estudiante);
console.log(estudiante.direccion);

console.log(estudiante[`direccion`]);

//Agregamos nuevas propiedades a el objeto
estudiante.colorOjos = "Azules";
console.log(estudiante);

//Agregando propiedades al objeto anidado
estudiante.direccion.postal= 503;

//Modificar propiedades
estudiante.direccion.numCasa =20
console.log(estudiante.direccion)

//Eliminar propiedades
delete estudiante.direccion.numCasa
console.log(estudiante.direccion)