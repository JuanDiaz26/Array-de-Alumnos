let alumnos = [
    { apellido: "Soria", notas: [3], inasistencias: 1 },
    { apellido: "Serrano", notas: [8], inasistencias: 0 },
    { apellido: "Santillan", notas: [7], inasistencias: 5 },
    { apellido: "Lopez", notas: [2], inasistencias: 0 },
    { apellido: "Lazarte", notas: [6], inasistencias: 1 },
    { apellido: "Luna", notas: [8], inasistencias: 0 },
    { apellido: "Cordero", notas: [7], inasistencias: 1 },
    { apellido: "Rodriguez", notas: [10], inasistencias: 7 },
    { apellido: "Villareal", notas: [7], inasistencias: 2 }
];

// Esto lee los nombres del primer array
const fs = require('fs');
let alumnosPrimerArray = [];
if (fs.existsSync('alumnos_primer_array.json')) {
    try {
        let data = fs.readFileSync('alumnos_primer_array.json', 'utf8');
        alumnosPrimerArray = JSON.parse(data);
    } catch (err) {
        console.log('Error al leer el archivo de alumnos del primer array.');
    }
}

// Esto srive para que se puedan combinar ambos array
let todosAlumnos = alumnos.concat(alumnosPrimerArray);

let regulares = [];
let libres = [];

todosAlumnos.forEach(alumno => {
    let estaLibre = alumno.inasistencias > 6;
    if (estaLibre) {
        libres.push(alumno);
    } else {
        regulares.push(alumno);
    }
});

regulares.sort((a, b) => a.apellido.localeCompare(b.apellido));
libres.sort((a, b) => a.apellido.localeCompare(b.apellido));

console.log("Alumnos Regulares:");
regulares.forEach(alumno => {
    console.log(`${alumno.apellido}`);
});

console.log("\nAlumnos Libres:");
libres.forEach(alumno => {
    console.log(`${alumno.apellido}`);
});