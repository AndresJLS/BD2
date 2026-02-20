var textoExportacion = "";

const catalogoApellidosNacionales = [
    "Hernández", "García", "Martínez", "López", "González",
    "Pérez", "Rodríguez", "Sánchez", "Ramírez", "Cruz",
    "Flores", "Gómez", "Morales", "Vázquez", "Jiménez",
    "Reyes", "Díaz", "Torres", "Gutiérrez", "Ruiz",
    "Mendoza", "Aguilar", "Ortiz", "Moreno", "Castillo",
    "Romero", "Álvarez", "Méndez", "Chávez", "Rivera",
    "Juárez", "Domínguez", "Herrera", "Medina", "Ramos",
    "Castro", "Ortega", "Vargas", "Santiago", "Salazar",
    "Rojas", "De la Cruz", "Guzmán", "Franco", "Silva",
    "Luna", "Muñoz", "Cabrera", "Delgado", "Contreras",
    "León", "Ríos", "Estrada", "Bautista", "Meza",
    "Gallegos", "Miranda", "Carrillo", "Valencia", "Nava",
    "Lara", "Pacheco", "Soto", "Cervantes", "Robledo",
    "Esquivel", "Salinas", "Maldonado", "Marín", "Calderón",
    "Lugo", "Rosas", "Padilla", "Fuentes", "Espinoza",
    "Rangel", "Acosta", "Sandoval", "Villegas", "Valdés",
    "Alfaro", "Camacho", "Guerrero", "Lozano", "Guevara",
    "Galindo", "Beltrán", "Orozco", "Pineda", "Navarro",
    "Parra", "Villalobos", "Duarte", "Serrano", "Ávila",
    "Ibarra", "Téllez", "Rocha", "Trejo", "Esparza"
];

const catalogoApellidosExtranjeros = [
    "NULL", "Petrov", "Sidorov", "Smirnov", "Kuznetsov", "Popov", "Vasiliev", "Sokolov", "Mikhailov", "Novikov",
    "Fedorov", "Morozov", "Volkov", "Alekseev", "Lebedev", "Semenov", "Egorov", "Pavlov", "Kozlov", "Stepanov",
    "Nikolaev", "Orlov", "Andreev", "Makarov", "Zakharov", "Zaitsev", "Soloviev", "Belov", "Komarov", "Grigoriev",
    "Romanov", "Pakhomov", "Antonov", "Tarasov", "Medvedev", "Zhukov", "Frolov", "Baranov", "Kulikov", "Gavrilov",
    "Yakovlev", "Kalinin", "Chernov", "Bykov", "Korolev", "Ponomarev", "Gusev", "Danilov", "Zorin", "Belyaev",
    "Demidov", "Larionov", "Timofeev", "Savelyev", "Ignatov", "Kapustin", "Ryabov", "Dorofeev", "Melnikov", "Fomin",
    "Tikhonov", "Golubev", "Sergeev", "Mironov", "Lapshin", "Seleznev", "Prokhorov", "Ustinov", "Borodin", "Martynov",
    "Krylov", "Ovchinnikov", "Shestakov", "Losev", "Dyakov", "Pankratov", "Sapozhnikov", "Kiselev", "Rozhkov", "Kravtsov",
    "Shiryaev", "Klimov", "Fadeev", "Chistyakov", "Trofimov", "Eliseev", "Nazarov", "Goncharov", "Karpov", "Lytkin",
    "Bondarev", "Fedoseev", "Sukhanov", "Pisarev", "Lukyanov", "Ostrovsky", "Meshkov", "Shuvalov", "Plotnikov", "Gordeev"
];

const catalogoNombresPrincipales = [
    "Juan", "José", "Luis", "Carlos", "Miguel", "Pedro", "Jorge", "Fernando", "Ricardo", "Alejandro",
    "Daniel", "David", "Eduardo", "Francisco", "Manuel", "Roberto", "Andrés", "Sergio", "Raúl", "Iván",
    "Héctor", "Arturo", "Alberto", "Mario", "Óscar", "Rubén", "Enrique", "Javier", "Adrián", "Esteban",
    "Diego", "Emilio", "Rodrigo", "Guillermo", "Salvador", "Hugo", "Alfonso", "Ramón", "Ignacio", "Tomás",
    "Benjamín", "Sebastián", "Pablo", "Leonardo", "Mauricio", "Ulises", "Federico", "Ernesto", "César", "Fabián",
    "Gael", "Damián", "Bruno", "Alan", "Axel", "Iker", "Kevin", "Jonathan", "Brian", "Edgar",
    "Ángel", "Jesús", "Cristian", "Marco", "Omar", "Ismael", "Abraham", "Samuel", "Josué", "Emanuel",
    "Noé", "Ezequiel", "Elías", "Matías", "Saúl", "Uriel", "Elian", "Lorenzo", "Nicolás", "Thiago",
    "Emiliano", "Santiago", "Máximo", "Camilo", "Gael", "Valentín", "Julián", "Cristóbal", "Iván", "Bautista",
    "Alexis", "Kevin", "Brayan", "Brandon", "Dylan", "Ian", "Álvaro", "Darío", "Rafael", "Teodoro"
];

const catalogoNombresSecundarios = [
    "Jean", "Pierre", "Paul", "Louis", "Jacques", "Michel", "Claude", "André", "Philippe", "Bernard",
    "François", "Julien", "Nicolas", "Thomas", "Antoine", "Sébastien", "Alexandre", "Mathieu", "Christophe", "Laurent",
    "Olivier", "Damien", "Romain", "Victor", "Hugo", "Lucas", "Maxime", "Baptiste", "Éric", "Loïc",
    "Théo", "Clément", "Florian", "Adrien", "Guillaume", "Benjamin", "Jérôme", "Rémi", "Yann", "Cédric",
    "Sophie", "Marie", "Camille", "Julie", "Claire", "Élise", "Chloé", "Manon", "Lucie", "Pauline",
    "Laura", "Émilie", "Caroline", "Sandrine", "Valérie", "Nathalie", "Isabelle", "Catherine", "Brigitte", "Monique",
    "Amandine", "Aurélie", "Justine", "Mélanie", "Anaïs", "Océane", "Margaux", "Noémie", "Léa", "Inès",
    "Zoé", "Agathe", "Maëlle", "Élodie", "Clara", "Romane", "Salomé", "Maëva", "Tiphaine", "Constance",
    "Gabriel", "Arthur", "Raphaël", "Nathan", "Enzo", "Kylian", "Noah", "Adam", "Samuel", "Eliott",
    "Lina", "Nina", "Aya", "Yasmine", "Imane", "Farah", "Sarah", "Nour", "Mariam", "Leïla"
];

function iniciarGeneracionDatos() {
    let tipoEstructuraElegida = document.getElementById("opcion").value;

    switch (tipoEstructuraElegida) {
        case "1": procesarEstructuraSQL(); break;
        case "2": procesarEstructuraSQL(); break;
        case "3": procesarEstructuraCSV(); break;
        case "4": procesarEstructuraJSON(); break;
    }
}

function procesarEstructuraSQL() {
    textoExportacion = "INSERT INTO alumnos VALUES ";
    let expedienteEstudiantil = 224250000;
    let cadenaNombreCompleto = "";
    let totalFilasSolicitadas = 0;
    totalFilasSolicitadas = document.getElementById('registros').value;
    let componenteNombreExtra = "";
    
    for (let indiceFila = 0; indiceFila < totalFilasSolicitadas; indiceFila++) {
        let apellidoMaternoLocal = catalogoApellidosNacionales[Math.floor(Math.random() * catalogoApellidosNacionales.length)];
        let apellidoMaternoForaneo = catalogoApellidosExtranjeros[Math.floor(Math.random() * catalogoApellidosExtranjeros.length)];
        let probabilidadNombreDoble = Math.random() < 0.5;
        console.log(probabilidadNombreDoble);
        let apellidoProcesadoSql;
        
        if (apellidoMaternoForaneo === "NULL") {
            apellidoProcesadoSql = "NULL";
        } else {
            apellidoProcesadoSql = `UPPER('${apellidoMaternoForaneo}')`;
        }
        
        cadenaNombreCompleto = "";
        componenteNombreExtra = "";
        
        if (probabilidadNombreDoble == 0) {
            cadenaNombreCompleto = catalogoNombresPrincipales[Math.floor(Math.random() * catalogoNombresPrincipales.length)];
        } else {
            cadenaNombreCompleto = catalogoNombresPrincipales[Math.floor(Math.random() * catalogoNombresPrincipales.length)];
            componenteNombreExtra = catalogoNombresSecundarios[Math.floor(Math.random() * catalogoNombresSecundarios.length)];
            cadenaNombreCompleto += ` ${componenteNombreExtra}`;
        }
        
        textoExportacion += `(${expedienteEstudiantil + indiceFila},UPPER('${apellidoMaternoLocal}'), ${apellidoProcesadoSql}, '${cadenaNombreCompleto}','a${expedienteEstudiantil + indiceFila}@unison.mx'),\n\n`;
    }
    
    textoExportacion = textoExportacion.slice(0, -4) + ";";
    document.getElementById("salida").innerHTML = textoExportacion;
}

function generarSQLpostgresql() {
    // Función pendiente de implementar según tu código original
}

function procesarEstructuraCSV() {
    textoExportacion = "matricula,apellido1,apellido2,nombre,correo\n";
    let expedienteEstudiantil = 224250000;
    let totalFilasSolicitadas = document.getElementById('registros').value;

    for (let indiceFila = 0; indiceFila < totalFilasSolicitadas; indiceFila++) {
        let apellidoMaternoForaneo = catalogoApellidosExtranjeros[Math.floor(Math.random() * catalogoApellidosExtranjeros.length)];
        let apellidoProcesadoCsv = apellidoMaternoForaneo === "NULL" ? "NULL" : apellidoMaternoForaneo;

        textoExportacion += `${expedienteEstudiantil + indiceFila},${catalogoApellidosNacionales[Math.floor(Math.random() * catalogoApellidosNacionales.length)]},${apellidoProcesadoCsv},${catalogoNombresPrincipales[Math.floor(Math.random() * catalogoNombresPrincipales.length)]}${Math.random() < 0.5 ? ` ${catalogoNombresSecundarios[Math.floor(Math.random() * catalogoNombresSecundarios.length)]}` : ""},a${expedienteEstudiantil + indiceFila}@unison.mx\n`;
    }

    document.getElementById("salida").innerHTML = textoExportacion.replaceAll("\n", "<br>");
}

function procesarEstructuraJSON() {
    textoExportacion = "[\n";
    let expedienteEstudiantil = 224250000;
    let totalFilasSolicitadas = document.getElementById('registros').value;

    for (let indiceFila = 0; indiceFila < totalFilasSolicitadas; indiceFila++) {
        let apellidoMaternoForaneo = catalogoApellidosExtranjeros[Math.floor(Math.random() * catalogoApellidosExtranjeros.length)];
        let apellidoProcesadoJson = apellidoMaternoForaneo === "NULL" ? "NULL" : `${apellidoMaternoForaneo}`;

        textoExportacion += `    {
        "matricula": ${expedienteEstudiantil + indiceFila},
        "apellido1": "${catalogoApellidosNacionales[Math.floor(Math.random() * catalogoApellidosNacionales.length)]}",
        "apellido2": "${apellidoProcesadoJson}",
        "nombre": "${catalogoNombresPrincipales[Math.floor(Math.random() * catalogoNombresPrincipales.length)]}${Math.random() < 0.5 ? ` ${catalogoNombresSecundarios[Math.floor(Math.random() * catalogoNombresSecundarios.length)]}` : ""}",
        "correojson": "a${expedienteEstudiantil + indiceFila}@unison.mx"
    }${indiceFila != totalFilasSolicitadas - 1 ? "," : ""}\n`;
    }
    textoExportacion += "]";

    document.getElementById("salida").innerHTML = textoExportacion.replaceAll("\n", "<br>");
}

function exportarDocumentoGenerado() {
    let nodoEnlaceTemporal = document.createElement("a");
    nodoEnlaceTemporal.setAttribute("href", "data:text/plain;charset=UTF-8," + encodeURIComponent(textoExportacion));
    
    let tipoEstructuraElegida = document.getElementById("opcion").value;

    switch (tipoEstructuraElegida) {
        case "1":
            nodoEnlaceTemporal.setAttribute("download", "sistema_escolar.sql");
            alert("Generando archivo SQL");
            break;
        case "2":
            nodoEnlaceTemporal.setAttribute("download", "sistema_escolar.sql");
            alert("Generando archivo Postgres");
            break;
        case "3":
            nodoEnlaceTemporal.setAttribute("download", "sistema_escolar.csv");
            alert("Generando archivo CSV");
            break;
        case "4":
            nodoEnlaceTemporal.setAttribute("download", "sistema_escolar.json");
            alert("Generando archivo JSON");
            break;
    }

    nodoEnlaceTemporal.style.display = "none";
    document.body.appendChild(nodoEnlaceTemporal);
    nodoEnlaceTemporal.click();
    document.body.removeChild(nodoEnlaceTemporal);
}