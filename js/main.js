console.log("Rueda Libre JS v0.3 cargado");

const tarifaUrbanaHora = 10000;
const tarifaUrbanaMedioDia = 30000;
const tarifaUrbanaDiaCompleto = 50000;

const tarifaMontanaHora = 15000;
const tarifaMontanaMedioDia = 45000;
const tarifaMontanaDiaCompleto = 70000;

const tarifaElectricaHora = 25000;
const tarifaElectricaMedioDia = 70000;
const tarifaElectricaDiaCompleto = 110000;

function normalizar(texto) {
    return (texto || "")
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function obtenerTarifa(tipo, plan) {
    tipo = normalizar(tipo);
    plan = normalizar(plan);

    switch (tipo) {
        case "urbana":
            switch (plan) {
                case "1 hora":
                case "hora":
                    return tarifaUrbanaHora;
                case "medio dia":
                    return tarifaUrbanaMedioDia;
                case "dia completo":
                    return tarifaUrbanaDiaCompleto;
            }
            break;

        case "montana":
            switch (plan) {
                case "1 hora":
                case "hora":
                    return tarifaMontanaHora;
                case "medio dia":
                    return tarifaMontanaMedioDia;
                case "dia completo":
                    return tarifaMontanaDiaCompleto;
            }
            break;

        case "electrica":
            switch (plan) {
                case "1 hora":
                case "hora":
                    return tarifaElectricaHora;
                case "medio dia":
                    return tarifaElectricaMedioDia;
                case "dia completo":
                    return tarifaElectricaDiaCompleto;
            }
            break;
    }

    return 0;
}

function aplicarPromocion(subtotal, tipo, dia, cantidad) {
    tipo = normalizar(tipo);
    dia = normalizar(dia);

    if (tipo === "urbana" && dia === "martes") {
        let tarifa = subtotal / cantidad;

        return Math.ceil(cantidad / 2) * tarifa;
    }

    if (tipo === "electrica" && (
        dia === "lunes" ||
        dia === "martes" ||
        dia === "miercoles" ||
        dia === "jueves"
    )) {
        return subtotal * 0.80;
    }

    return subtotal;
}

function validarDia(dia) {
    switch (normalizar(dia)) {
        case "lunes":
        case "martes":
        case "miercoles":
        case "jueves":
        case "viernes":
        case "sabado":
        case "domingo":
            return true;

        default:
            return false;
    }
}

function cotizar(tipo, plan, cantidad = 1, dia = "lunes") {
    let tarifa = obtenerTarifa(tipo, plan);

    if (tarifa === 0) {
        return null;
    }

    if (!Number.isInteger(cantidad) || cantidad < 1) {
        return null;
    }

    if (!validarDia(dia)) {
        return null;
    }

    let subtotal = tarifa * cantidad;

    let total = aplicarPromocion(subtotal, tipo, dia, cantidad);

    return total;
}

function formatearPesos(valor) {
    let texto = String(valor);
    let resultado = "";
    let contador = 0;

    for (let i = texto.length - 1; i >= 0; i--) {

        resultado = texto[i] + resultado;
        contador++;

        if (contador === 3 && i > 0) {
            resultado = "." + resultado;
            contador = 0;
        }
    }

    return `$${resultado}`;
}

function nombrePromocion(tipo, dia) {
    if (tipo === "urbana" && dia === "martes") {
        return "2x1 en urbanas";
    }

    if (tipo === "electrica" && (
        dia === "lunes" ||
        dia === "martes" ||
        dia === "miercoles" ||
        dia === "jueves"
    )) {
        return "20% en eléctricas";
    }

    return "sin promoción";
}

function probarCotizador() {

    console.assert(
        cotizar("urbana", "hora", 2, "martes") === 10000,
        "Error prueba 1"
    );

    console.assert(
        cotizar("urbana", "medio dia", 3, "martes") === 60000,
        "Error prueba 2"
    );

    console.assert(
        cotizar("electrica", "medio dia", 2, "lunes") === 112000,
        "Error prueba 3"
    );

    console.assert(
        cotizar("electrica", "dia completo", 1, "viernes") === 110000,
        "Error prueba 4"
    );

    console.assert(
        cotizar("montana", "hora", 2, "domingo") === 30000,
        "Error prueba 5"
    );

    console.assert(
        cotizar("urbana", "hora") === 10000,
        "Error prueba 6"
    );

    console.log("Pruebas del cotizador finalizadas");
}

function iniciarMenu() {

    let opcion;

    do {
        opcion = normalizar(prompt("Escribe cotizar o salir") || "salir");

        if (opcion === "cotizar") {

            let tipo = normalizar(prompt("bicicleta: urbana, montaña o electrica"));
            let plan = normalizar(prompt("plan: hora, medio día o día completo"));
            let cantidad = Number(prompt("cantidad de bicicletas:"));
            let dia = normalizar(prompt("día de la semana:"));

            if (!Number.isInteger(cantidad) || cantidad < 1) {
                console.warn("Cantidad inválida");
                alert("Cantidad inválida");
                continue;
            }

            let tarifa = obtenerTarifa(tipo, plan);

            if (tarifa === 0) {
                console.warn("Bicicleta o plan inválido");
                alert("Bicicleta o plan inválido");
                continue;
            }

            if (!validarDia(dia)) {
                console.warn("Día inválido");
                alert("Día inválido");
                continue;
            }

            let total = cotizar(tipo, plan, cantidad, dia);
            let subtotal = tarifa * cantidad;
            let descuento = subtotal - total;
            let promocion = nombrePromocion(tipo, dia);

            let mensaje = `COTIZACIÓN RUEDA LIBRE
Bicicleta: ${tipo}
Plan: ${plan}
Cantidad: ${cantidad}
Día: ${dia}
Subtotal: ${formatearPesos(subtotal)}
Promoción: ${promocion}
Descuento: ${formatearPesos(descuento)}
Total: ${formatearPesos(total)}`;

            console.log(mensaje);
            alert(mensaje);

        } else if (opcion !== "salir") {

            console.warn("Opción inválida");
            alert("Opción inválida");

        }

    } while (opcion !== "salir");

    console.log("Cotizador finalizado");
}

probarCotizador();

if (window.location.pathname.endsWith("/tarifas.html")) {
    iniciarMenu();
}