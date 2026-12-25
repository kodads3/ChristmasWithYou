// =====================================
// PANTALLA DE BIENVENIDA
// =====================================

const bienvenida = document.getElementById("bienvenida");
const cabana = document.getElementById("cabana");
const btnEntrar = document.getElementById("btnEntrar");

btnEntrar.addEventListener("click", function () {

    bienvenida.classList.add("oculto");
    cabana.classList.remove("oculto");

});


// =====================================
// NIEVE ANIMADA
// =====================================

const contenedorNieve = document.getElementById("nieve");

function crearNieve() {

    contenedorNieve.innerHTML = "";

    for (let i = 0; i < 220; i++) {

        const copo = document.createElement("div");

        copo.classList.add("copo");

        const tamano = Math.random() * 4 + 1;
        const duracion = Math.random() * 4 + 3;

        copo.style.width = tamano + "px";
        copo.style.height = tamano + "px";

        copo.style.left = Math.random() * 100 + "%";

        copo.style.animationDuration =
            duracion + "s";

        copo.style.animationDelay =
            -Math.random() * duracion + "s";

        contenedorNieve.appendChild(copo);
    }
}

// Ejecutar la funcion de nieve
crearNieve();


// =====================================
// LUCES NAVIDEÑAS
// =====================================

// =====================================
// LUCES NAVIDEÑAS
// =====================================

const contenedorLuces =
    document.getElementById("lucesNavidenas");

const colores = [
    "#FFD700", // Dorado
    "#FF003C", // Rojo
    "#00FF66", // Verde
    "#00BFFF", // Azul
    "#FF9500", // Naranja
    "#FF1493", // Rosado
    "#B026FF", // Violeta
    "#00FFFF"  // Turquesa
];

const posicionesLuces = [
    [82, 17],
    [80, 22],
    [84, 24],
    [78, 29],
    [86, 31],
    [81, 35],
    [88, 38],
    [76, 40],
    [84, 43],
    [79, 46],
    [89, 49],
    [74, 51],
    [83, 54],
    [91, 56],
    [77, 57],
    [86, 58]
];

function crearLuces() {

    contenedorLuces.innerHTML = "";

    posicionesLuces.forEach(function (posicion, i) {

        const luz = document.createElement("div");

        luz.classList.add("luz");

        // Algunas luces tendrán destellos
        if (i % 3 === 0) {
            luz.classList.add("destello");
        }

        luz.style.left = posicion[0] + "%";
        luz.style.top = posicion[1] + "%";

        luz.style.setProperty(
            "--color",
            colores[i % colores.length]
        );

        const duracion = Math.random() * 2 + 2;

        luz.style.setProperty(
            "--duracion",
            duracion + "s"
        );

        luz.style.animationDelay =
            -Math.random() * duracion + "s";

        contenedorLuces.appendChild(luz);

    });
}

crearLuces();

// =====================================
// BRASAS DE LA CHIMENEA
// =====================================

const contenedorBrasas =
    document.getElementById("brasas");

function crearBrasas() {

    contenedorBrasas.innerHTML = "";

    for (let i = 0; i < 35; i++) {

        const brasa = document.createElement("div");

        brasa.classList.add("brasa");

        const tamano = Math.random() * 3 + 1;
        const duracion = Math.random() * 2 + 1.5;

        brasa.style.width = tamano + "px";
        brasa.style.height = tamano + "px";

        brasa.style.left = Math.random() * 100 + "%";

        brasa.style.animationDuration =
            duracion + "s";

        brasa.style.animationDelay =
            -Math.random() * duracion + "s";

        contenedorBrasas.appendChild(brasa);
    }
}

// Ejecutar la funcion de brasas
crearBrasas();

// =====================================
// VENTANA DE MENSAJES
// =====================================

const modal = document.getElementById("modal");

const iconoModal =
    document.getElementById("iconoModal");

const tituloModal =
    document.getElementById("tituloModal");

const mensajeModal =
    document.getElementById("mensajeModal");

function abrirModal(icono, titulo, mensaje) {

    iconoModal.textContent = icono;
    tituloModal.textContent = titulo;
    mensajeModal.textContent = mensaje;

    modal.classList.remove("oculto");
}

function cerrarModal() {

    modal.classList.add("oculto");

}

document.getElementById("cerrarModal")
    .addEventListener("click", cerrarModal);

document.getElementById("btnContinuar")
    .addEventListener("click", cerrarModal);

modal.addEventListener("click", function (evento) {

    if (evento.target === modal) {
        cerrarModal();
    }

});

document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {
        cerrarModal();
    }

});

// CHOCOLATE CALIENTE

document.getElementById("puntoChocolate")
    .addEventListener("click", function () {

        abrirModal(
            "☕",
            "Un chocolatito",
            "Hoy te brindo un chocolate preparado por mí, por si estas teniendo una navidad un poquito simple, espero esto te endulce la noche. provechito Fer."
        );

    });

    // VENTANA NEVADA

// =====================================
// VENTANA CINEMATOGRAFICA
// =====================================

// =====================================
// VENTANA CINEMATOGRAFICA
// =====================================

const escenario =
    document.getElementById("escenario");

const puntoVentana =
    document.getElementById("puntoVentana");

const escenaExterior =
    document.getElementById("escenaExterior");

const btnRegresar =
    document.getElementById("btnRegresar");

let escenaVentanaActiva = false;

let temporizadorVentana;
let temporizadorRegreso;


// ACERCAR CAMARA

function acercarVentana() {

    if (escenaVentanaActiva) {
        return;
    }

    escenaVentanaActiva = true;

    escenario.classList.add("zoomVentana");

    temporizadorVentana = setTimeout(function () {

        mostrarExterior();

    }, 2200);

}


// MOSTRAR PAISAJE EXTERIOR

function mostrarExterior() {

    escenaExterior.classList.remove("oculto");

    requestAnimationFrame(function () {

        requestAnimationFrame(function () {

            escenaExterior.classList.add("visible");

            iniciarVuelo();

        });

    });

}


// REGRESAR A LA CABANA

function regresarCabana() {

    if (!escenaVentanaActiva) {
        return;
    }

    clearTimeout(temporizadorVentana);
    clearTimeout(temporizadorRegreso);
    detenerVuelo();

    escenaExterior.classList.remove("visible");

    escenario.classList.remove("zoomVentana");

    temporizadorRegreso = setTimeout(function () {

        escenaExterior.classList.add("oculto");

        escenaVentanaActiva = false;

    }, 450);

}


// EVENTOS

puntoVentana.addEventListener(
    "click",
    acercarVentana
);

btnRegresar.addEventListener(
    "click",
    regresarCabana
);

document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {

        regresarCabana();

    }

});

// Regreso provisional con Escape

document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {

        regresarCabana();

    }

});

    // CHIMENEA INTERACTIVA

const resplandor =
    document.getElementById("resplandorChimenea");

const intensidadesFuego = [1, 0.4, 1.5];

let nivelFuego = 0;

document.getElementById("puntoChimenea")
    .addEventListener("click", function () {

        nivelFuego =
            (nivelFuego + 1) % intensidadesFuego.length;

        resplandor.style.setProperty(
            "--intensidadFuego",
            intensidadesFuego[nivelFuego]
        );

    });

    // ARBOL INTERACTIVO

const modosLuces = [

    [
        "#FFD700", "#FF003C",
        "#00FF66", "#00BFFF",
        "#FF9500", "#FF1493",
        "#B026FF", "#00FFFF"
    ],

    [
        "#FF003C", "#FF1493",
        "#FF77BB", "#FFD700"
    ],

    [
        "#FFD700", "#FF9500",
        "#FFF4CC"
    ],

    [
        "#00BFFF", "#B026FF",
        "#00FFFF", "#FF1493"
    ]

];

let modoActual = 0;

document.getElementById("puntoArbol")
    .addEventListener("click", function () {

        modoActual =
            (modoActual + 1) % modosLuces.length;

        const luces =
            document.querySelectorAll(".luz");

        const paleta = modosLuces[modoActual];

        luces.forEach(function (luz, i) {

            luz.style.setProperty(
                "--color",
                paleta[i % paleta.length]
            );

        });

    });

    // =====================================
// NIEVE EXTERIOR
// =====================================

const contenedorNieveExterior =
    document.getElementById("nieveExterior");

function crearNieveExterior() {

    contenedorNieveExterior.innerHTML = "";

    for (let i = 0; i < 250; i++) {

        const copo = document.createElement("div");

        copo.classList.add("copoExterior");

        const tamano = Math.random() * 5 + 1;
        const duracion = Math.random() * 8 + 5;

        copo.style.width = tamano + "px";
        copo.style.height = tamano + "px";

        copo.style.left = Math.random() * 100 + "%";

        copo.style.setProperty(
            "--opacidad",
            Math.random() * 0.7 + 0.3
        );

        copo.style.animationDuration =
            duracion + "s";

        copo.style.animationDelay =
            -Math.random() * duracion + "s";

        if (tamano > 4) {

            copo.style.filter = "blur(1.5px)";

        }

        contenedorNieveExterior.appendChild(copo);

    }
}

crearNieveExterior();

// =====================================
// VUELO DEL TRINEO
// =====================================

const vueloNavideno =
    document.getElementById("vueloNavideno");

let temporizadorTrineo;

function iniciarVuelo() {

    detenerVuelo();

    temporizadorTrineo = setTimeout(function () {

        vueloNavideno.classList.add("volando");

    }, 2000);

}

function detenerVuelo() {

    clearTimeout(temporizadorTrineo);

    vueloNavideno.classList.remove("volando");

}

// =====================================
// REGALOS NAVIDEÑOS
// =====================================

const escenaRegalos =
    document.getElementById("escenaRegalos");

const puntoRegalos =
    document.getElementById("puntoRegalos");

const btnVolverRegalos =
    document.getElementById("btnVolverRegalos");

puntoRegalos.addEventListener("click", function () {

    escenaRegalos.classList.remove("oculto");

});

btnVolverRegalos.addEventListener("click", function () {

    escenaRegalos.classList.add("oculto");

});

// =====================================
// SORPRESAS DE LOS REGALOS
// =====================================

const sorpresasRegalos = [

    {
        icono: "✨",
        titulo: "Primer regalo",
        mensaje: "Este es un ticket valido para un kfc totalmente gratis. solo debes recordar el codigo: 'kferc'. Canjéalo con Gabriel el día que se vean."
    },

    {
        icono: "✨",
        titulo: "Segundo regalo",
        mensaje: "Este codigo es valido para canjear por un beso mío. (solo si quieres). El codigo es: 'gabomiedoso'."
    },

    {
        icono: "✨",
        titulo: "Tercer regalo",
        mensaje: "Este es un regalo sorpresa. Lo descubriras pronto..."
    }

];

// EXPLOSION DE PARTICULAS

function crearParticulasRegalo(regalo) {

    for (let i = 0; i < 45; i++) {

        const particula = document.createElement("span");

        particula.classList.add("particulaRegalo");

        const angulo = Math.random() * Math.PI * 2;

        const distancia = Math.random() * 150 + 40;

        const x = Math.cos(angulo) * distancia;
        const y = Math.sin(angulo) * distancia;

        particula.style.setProperty("--x", x + "px");
        particula.style.setProperty("--y", y + "px");

        const tamano = Math.random() * 6 + 3;

        particula.style.width = tamano + "px";
        particula.style.height = tamano + "px";

        regalo.appendChild(particula);

        setTimeout(function () {

            particula.remove();

        }, 1200);

    }

}

// ABRIR LOS REGALOS

const regalos = document.querySelectorAll(".regalo");

let regaloEnApertura = false;

regalos.forEach(function (regalo) {

    regalo.addEventListener("click", function () {

        if (regaloEnApertura) {
            return;
        }

        const indice = Number(regalo.dataset.regalo);

        const sorpresa = sorpresasRegalos[indice];

        // Si ya fue abierto, mostrar nuevamente el mensaje

        if (regalo.classList.contains("abierto")) {

            abrirModal(
                sorpresa.icono,
                sorpresa.titulo,
                sorpresa.mensaje
            );

            return;
        }

        regaloEnApertura = true;

        regalo.classList.add("abriendo");

        setTimeout(function () {

            regalo.classList.remove("abriendo");
            regalo.classList.add("abierto");

            crearParticulasRegalo(regalo);

            setTimeout(function () {

                if (!escenaRegalos.classList.contains("oculto")) {

                    abrirModal(
                        sorpresa.icono,
                        sorpresa.titulo,
                        sorpresa.mensaje
                    );

                }

                regaloEnApertura = false;

            }, 1200);

        }, 600);

    });

});

// =====================================
// CARTA ROMANTICA
// =====================================

const escenaCarta =
    document.getElementById("escenaCarta");

const puntoCarta =
    document.getElementById("puntoCarta");

const sobreCarta =
    document.getElementById("sobreCarta");

const btnVolverCarta =
    document.getElementById("btnVolverCarta");

const cartaRomantica =
    document.getElementById("cartaRomantica");

const contenedorSobre =
    document.getElementById("contenedorSobre");

const instruccionCarta =
    document.getElementById("instruccionCarta");

const textoCarta =
    document.getElementById("textoCarta");

const firmaCarta =
    document.getElementById("firmaCarta");

let temporizadorCarta;

puntoCarta.addEventListener("click", function () {

    escenaCarta.classList.remove("oculto");

});

btnVolverCarta.addEventListener("click", function () {

    clearTimeout(temporizadorCarta);

    clearTimeout(temporizadorEscritura);

    escenaCarta.classList.add("oculto");

    sobreCarta.classList.remove("abierto");

    contenedorSobre.classList.remove("oculto");

    instruccionCarta.classList.remove("oculto");

    cartaRomantica.classList.add("oculto");

    firmaCarta.classList.add("oculto");

    textoCarta.classList.remove("escribiendo");

    textoCarta.textContent = "";

    corazonesCarta.innerHTML = "";

});

sobreCarta.addEventListener("click", function () {

    if (sobreCarta.classList.contains("abierto")) {
        return;
    }

    sobreCarta.classList.add("abierto");

    temporizadorCarta = setTimeout(function () {

        contenedorSobre.classList.add("oculto");

        instruccionCarta.classList.add("oculto");

        cartaRomantica.classList.remove("oculto");

        crearCorazonesCarta();

        escribirCarta();

    }, 2000);

});

// =====================================
// ESCRITURA DE LA CARTA
// =====================================

let temporizadorEscritura;

const mensajeCarta = `No soy muy bueno con las palabras, pero hoy quiero que sepas que mi ser está contigo.

Espero que este pequeño detalle pueda acercarte un poco más a mí, pero sobre todo espero que te haya sacado una sonrisa.

No siempre tengo las mejores ideas pero quería formar parte de esta noche, espero te guste esto que fue preparado para ti de manera espontánea, no tuve mucho tiempo de preparar algo mucho más bonito entonces quedó medio feito pero qué importa.

Gracias por formar parte de mi vida. Me haces muy feliz.

Feliz Navidad, Fernanda. Te quiero mucho.`;

function escribirCarta() {

    clearTimeout(temporizadorEscritura);

    textoCarta.textContent = "";

    textoCarta.classList.add("escribiendo");

    firmaCarta.classList.add("oculto");

    let indice = 0;

    function escribirLetra() {

        if (indice < mensajeCarta.length) {

            textoCarta.textContent += mensajeCarta[indice];

            indice++;

            temporizadorEscritura = setTimeout(
                escribirLetra,
                25
            );

        } else {

            textoCarta.classList.remove("escribiendo");

            firmaCarta.classList.remove("oculto");

        }

    }

    escribirLetra();

}

// =====================================
// CORAZONES DE LA CARTA
// =====================================

const corazonesCarta =
    document.getElementById("corazonesCarta");

function crearCorazonesCarta() {

    corazonesCarta.innerHTML = "";

    const colores = [
        "#FF1744",
        "#FF4081",
        "#FF77AA",
        "#FFD700",
        "#FF003C"
    ];

    for (let i = 0; i < 40; i++) {

        const corazon = document.createElement("span");

        corazon.classList.add("corazonFlotante");

        corazon.textContent = i % 3 === 0 ? "♡" : "♥";

        corazon.style.left = Math.random() * 100 + "%";

        corazon.style.fontSize =
            Math.random() * 25 + 10 + "px";

        corazon.style.setProperty(
            "--colorCorazon",
            colores[Math.floor(Math.random() * colores.length)]
        );

        const duracion = Math.random() * 8 + 6;

        corazon.style.animationDuration = duracion + "s";

        corazon.style.animationDelay =
            -Math.random() * duracion + "s";

        corazonesCarta.appendChild(corazon);

    }

}

// =====================================
// FRASCO DE RAZONES
// =====================================

const escenaFrasco =
    document.getElementById("escenaFrasco");

const puntoFotos =
    document.getElementById("puntoFotos");

const btnVolverFrasco =
    document.getElementById("btnVolverFrasco");

const papelitosFrasco =
    document.getElementById("papelitosFrasco");

const coloresPapelitos = [
    "#FF1744",
    "#FF77AA",
    "#FFD700",
    "#B026FF",
    "#00E5FF",
    "#00E676",
    "#FF9500"
];

function crearPapelitosFrasco(cantidad = 25) {

    papelitosFrasco.innerHTML = "";

    for (let i = 0; i < cantidad; i++) {

        const papelito = document.createElement("span");

        papelito.classList.add("papelitoAmor");

        const columna = i % 4;

        const fila = Math.floor(i / 4);

        papelito.style.left =
            5 + columna * 22 + Math.random() * 4 + "%";

        papelito.style.bottom =
            3 + fila * 9 + Math.random() * 3 + "%";

        papelito.style.setProperty(
            "--colorPapel",
            coloresPapelitos[i % coloresPapelitos.length]
        );

        papelito.style.setProperty(
            "--rotacion",
            Math.random() * 70 - 35 + "deg"
        );

        papelitosFrasco.appendChild(papelito);

    }

}

crearPapelitosFrasco();

puntoFotos.addEventListener("click", function () {

    escenaFrasco.classList.remove("oculto");

});

btnVolverFrasco.addEventListener("click", function () {

    escenaFrasco.classList.add("oculto");

});

// 25 RAZONES PARA AMARTE

const razonesAmor = [

    "Porque tu sonrisa es muy linda.",

    "Porque escuchar tu voz es en uno de mis momentos favoritos.",

    "Porque contigo puedo ser yo mismo.",

    "Porque vales completamente la pena.",

    "Porque me encanta tu manera de ser.",

    "Porque aún hay muchas experiencias que quisiera vivir contigo.",

    "Porque pensar en ti me hace sonreír.",

    "Porque tus ojos son lo más lindo que vi en mi vida.",

    "Porque me encanta la manera en la que te expresas.",

    "Porque incluso desde lejos me haces sentir acompañado.",

    "Porque admiro la persona que eres.",

    "Porque me divierto con nuestras conversaciones.",

    "Porque contigo he descubierto quien soy realmente.",

    "Porque siempre pienso en ti.",

    "Porque me ilusiona imaginar días junto a ti.",

    "Porque amo cada pequeño detalle de ti.",

    "Porque me haces querer ser una mejor persona.",

    "Porque nuestras risas son mis sonidos favoritos.",

    "Porque eres una de las personas más especiales de mi vida.",

    "Porque ningún regalo podría compararse contigo.",

    "Porque serás la mejor docente que existe.",

    "Porque sin importar qué, siempre fuiste tú.",

    "Porque volvería a bajar para volverte a conocer una y otra vez.",

    "Porque volvería a elegirte una y mil veces.",

    "Porque eres tú, Fer. Y creo que esa es mi mayor razón."

];

const frascoAmor =
    document.getElementById("frascoAmor");

const btnSacarRazon =
    document.getElementById("btnSacarRazon");

const razonRevelada =
    document.getElementById("razonRevelada");

const numeroRazon =
    document.getElementById("numeroRazon");

const textoRazon =
    document.getElementById("textoRazon");

const contadorRazones =
    document.getElementById("contadorRazones");

const progresoRazones =
    document.getElementById("progresoRazones");

let razonesDescubiertas = [];

let sacandoPapelito = false;

function actualizarFrasco() {

    const cantidad = razonesDescubiertas.length;

    contadorRazones.textContent =
        cantidad + " de 25 razones descubiertas";

    progresoRazones.style.width =
        (cantidad / razonesAmor.length) * 100 + "%";

    crearPapelitosFrasco(
        razonesAmor.length - cantidad
    );

    if (cantidad === razonesAmor.length) {

        btnSacarRazon.textContent =
            "Has descubierto todas las razones ♡";

        btnSacarRazon.disabled = true;

        frascoAmor.disabled = true;

    }

}

function crearMagiaFrasco() {

    for (let i = 0; i < 35; i++) {

        const particula = document.createElement("span");

        particula.classList.add("particulaFrasco");

        particula.textContent =
            i % 2 === 0 ? "♥" : "✦";

        const angulo = Math.random() * Math.PI * 2;

        const distancia = Math.random() * 140 + 30;

        particula.style.setProperty(
            "--x",
            Math.cos(angulo) * distancia + "px"
        );

        particula.style.setProperty(
            "--y",
            Math.sin(angulo) * distancia + "px"
        );

        particula.style.setProperty(
            "--colorParticula",
            i % 2 === 0 ? "#FF4081" : "#FFD700"
        );

        frascoAmor.appendChild(particula);

        setTimeout(function () {

            particula.remove();

        }, 1500);

    }

}

function sacarRazon() {

    if (
        sacandoPapelito ||
        razonesDescubiertas.length === razonesAmor.length
    ) {
        return;
    }

    sacandoPapelito = true;

    btnSacarRazon.disabled = true;

    razonRevelada.classList.add("oculto");

    frascoAmor.classList.add("agitando");

    const disponibles = razonesAmor
        .map(function (razon, indice) {
            return indice;
        })
        .filter(function (indice) {
            return !razonesDescubiertas.includes(indice);
        });

    const indiceAleatorio = disponibles[
        Math.floor(Math.random() * disponibles.length)
    ];

    setTimeout(function () {

        frascoAmor.classList.remove("agitando");

        frascoAmor.classList.add("destapado");

        const papelito = document.createElement("span");

        papelito.classList.add("papelitoVolador");

        papelito.style.setProperty(
            "--colorPapel",
            coloresPapelitos[
                Math.floor(
                    Math.random() * coloresPapelitos.length
                )
            ]
        );

        frascoAmor.appendChild(papelito);

        crearMagiaFrasco();

        setTimeout(function () {

            papelito.remove();

            frascoAmor.classList.remove("destapado");

            razonesDescubiertas.push(indiceAleatorio);

            numeroRazon.textContent =
                "RAZÓN N.º " + razonesDescubiertas.length;

            textoRazon.textContent =
                razonesAmor[indiceAleatorio];

            razonRevelada.classList.remove("oculto");

            razonRevelada.classList.remove("revelando");

            void razonRevelada.offsetWidth;

            razonRevelada.classList.add("revelando");

            actualizarFrasco();

            guardarRazones();

            sacandoPapelito = false;

            btnSacarRazon.disabled =
                razonesDescubiertas.length === razonesAmor.length;

        }, 1200);

    }, 700);

}

frascoAmor.addEventListener("click", sacarRazon);

btnSacarRazon.addEventListener("click", sacarRazon);

// GUARDAR PROGRESO DEL FRASCO

function guardarRazones() {

    try {

        localStorage.setItem(
            "christmasWithYouRazones",
            JSON.stringify(razonesDescubiertas)
        );

    } catch (error) {

        console.warn("No se pudo guardar el progreso.");

    }

}

function cargarRazones() {

    try {

        const progresoGuardado = localStorage.getItem(
            "christmasWithYouRazones"
        );

        if (progresoGuardado) {

            const datos = JSON.parse(progresoGuardado);

            if (Array.isArray(datos)) {

                razonesDescubiertas = [...new Set(
                    datos.filter(function (indice) {

                        return Number.isInteger(indice) &&
                            indice >= 0 &&
                            indice < razonesAmor.length;

                    })
                )];

            }

        }

    } catch (error) {

        razonesDescubiertas = [];

    }

    actualizarFrasco();

    if (razonesDescubiertas.length > 0) {

        const ultimaRazon = razonesDescubiertas[
            razonesDescubiertas.length - 1
        ];

        numeroRazon.textContent =
            "RAZÓN N.º " + razonesDescubiertas.length;

        textoRazon.textContent =
            razonesAmor[ultimaRazon];

        razonRevelada.classList.remove("oculto");

    }

}

cargarRazones();