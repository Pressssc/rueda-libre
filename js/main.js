
console.log("Rueda Libre JS v0.2 cargado");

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

let opcion;

if (window.location.pathname.endsWith("/tarifas.html")) {

    do {

        opcion = normalizar(prompt("Escribe cotizar o salir") || "salir");

        if (opcion === "cotizar") {

            let tipo = normalizar(prompt("bicicleta: urbana, montaña o electrica"));
            let plan = normalizar(prompt("plan: hora, medio día o día completo"));
            let cantidad = Number(prompt("cantidad de bicicletas:"));
            let dia = normalizar(prompt("día de la semana:"));

            let tarifa = 0;
            let descuento = 0;
            let promocion = "sin promoción";

            if (Number.isNaN(cantidad) || cantidad < 1 || !Number.isInteger(cantidad)) {
                console.warn("Cantidad inválida");
                alert("Cantidad inválida");
                continue;
            }

            switch (tipo) {

                case "urbana":

                    switch (plan) {
                        case "1 hora":
                        case "hora":
                            tarifa = tarifaUrbanaHora;
                            break;
                        case "medio dia":
                            tarifa = tarifaUrbanaMedioDia;
                            break;
                        case "dia completo":
                            tarifa = tarifaUrbanaDiaCompleto;
                            break;
                    }

                    break;

                case "montana":

                    switch (plan) {
                        case "1 hora":
                        case "hora":
                            tarifa = tarifaMontanaHora;
                            break;
                        case "medio dia":
                            tarifa = tarifaMontanaMedioDia;
                            break;
                        case "dia completo":
                            tarifa = tarifaMontanaDiaCompleto;
                            break;
                    }

                    break;

                case "electrica":

                    switch (plan) {
                        case "1 hora":
                        case "hora":
                            tarifa = tarifaElectricaHora;
                            break;
                        case "medio dia":
                            tarifa = tarifaElectricaMedioDia;
                            break;
                        case "dia completo":
                            tarifa = tarifaElectricaDiaCompleto;
                            break;
                    }

                    break;
            }

            if (tarifa === 0) {
                console.warn("Bicicleta o plan inválido");
                alert("Bicicleta o plan inválido");
                continue;
            }

            switch (dia) {
                case "lunes":
                case "martes":
                case "miercoles":
                case "jueves":
                case "viernes":
                case "sabado":
                case "domingo":
                    break;

                default:
                    console.warn("Día inválido");
                    alert("Día inválido");
                    continue;
            }

            let subtotal = tarifa * cantidad;

            if (tipo === "urbana" && dia === "martes") {

                descuento = subtotal - Math.ceil(cantidad / 2) * tarifa;
                promocion = "2x1 en urbanas";

            } else if (tipo === "electrica" && (dia === "lunes" || dia === "martes" || dia === "miercoles" || dia === "jueves")) {

                descuento = subtotal * 0.20;
                promocion = "20% en eléctricas";

            }

            let total = subtotal - descuento;

            let mensaje = `COTIZACIÓN RUEDA LIBRE
Bicicleta: ${tipo}
Plan: ${plan}
Cantidad: ${cantidad}
Día: ${dia}
Subtotal: $${subtotal.toLocaleString("es-CO")}
Promoción: ${promocion}
Descuento: $${descuento.toLocaleString("es-CO")}
Total: $${total.toLocaleString("es-CO")}`;

            console.log(mensaje);
            alert(mensaje);

        } else if (opcion !== "salir") {

            console.warn("Opción inválida");
            alert("Opción inválida");

        }

    } while (opcion !== "salir");

    console.log("Cotizador finalizado");
}
