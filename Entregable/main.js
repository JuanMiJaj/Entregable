const inventarioLibros = [
    {
        titulo:"El principe",
        autor:"Maquiavelo",
        disponible: true,
    },
    {
        titulo:"El libro del duelo",
        autor:"Ricardo Silva",
        disponible: true,
    },
    {
        titulo:"Percy Jackson y los dioses del olimpo",
        autor:"Rick Riordan",
        disponible: false,
    },
];

inventarioLibros.push({
    titulo:"Harry Potter",
    autor:"J.K Rowling",
    disponible: true,
});

const librosDisponibles = inventarioLibros.filter(libro => libro.disponible);
console.log(librosDisponibles);

const{titulo, autor} = librosDisponibles[0];
console.log(`Lease ${titulo} del socio ${autor}`);

