// Esto permitte que se pueda realziar la carga de alumnos por consola y asi ser guardados en un json para usarlos en el segundo array
const readline = require('readline');
const fs = require('fs');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let alumnos = [];

function cargarAlumno() {
    rl.question('Ingrese apellido: ', (apellido) => {
        rl.question('Ingrese notas (separadas por coma): ', (notasStr) => {
            let notas = notasStr.split(',').map(n => parseFloat(n.trim()));
            rl.question('Ingrese inasistencias: ', (inasistenciasStr) => {
                let inasistencias = parseInt(inasistenciasStr.trim());

                let suma = notas.reduce((a, b) => a + b, 0);
                let promedio = suma / notas.length;

                let estaLibre = inasistencias > 6;

                console.log(`Alumno: ${apellido}`);
                console.log(`Promedio: ${promedio.toFixed(2)}`);
                console.log(`Estado: ${estaLibre ? 'Libre' : 'Regular'}`);
                
                alumnos.push({ apellido, notas, inasistencias, promedio, estaLibre });
                
                rl.question('¿Quieres cargar otro alumno? (s/n): ', (respuesta) => {
                    if (respuesta.toLowerCase() === 's') {
                        cargarAlumno();
                    } else {
                        console.log(`Total de alumnos cargados: ${alumnos.length}`);
                        // Sirve para guardar los datos en un json y luego leerlos en el otro archivo
                        fs.writeFileSync('alumnos_primer_array.json', JSON.stringify(alumnos));
                        rl.close();
                    }
                });
            });
        });
    });
}

cargarAlumno();