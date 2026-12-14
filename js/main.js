console.log("Rueda Libre js v0.1 cargado");

const tarifaUrbanaHora = 10000;
const tarifaUrbanaMedioDia = 30000;
const tarifaUrbanaDiaCompleto = 50000;

const tarifaMontanaHora = 15000;
const tarifaMontanaMedioDia = 45000;
const tarifaMontanaDiaCompleto = 70000;

const tarifaElectricaHora = 25000;
const tarifaElectricaMedioDia = 70000;
const tarifaElectricaDiaCompleto = 110000;

console.table({
    Urbana: {
        Hora: tarifaUrbanaHora,
        MedioDia: tarifaUrbanaMedioDia,
        DiaCompleto: tarifaUrbanaDiaCompleto
    },
    Montana: {
        Hora: tarifaMontanaHora,
        MedioDia: tarifaMontanaMedioDia,
        DiaCompleto: tarifaMontanaDiaCompleto
    },
    Electrica: {
        Hora: tarifaElectricaHora,
        MedioDia: tarifaElectricaMedioDia,
        DiaCompleto: tarifaElectricaDiaCompleto
    }
});

const tipo = "eléctricas";
const plan = "medio día";
const cantidad = 2;

const total = cantidad * tarifaElectricaMedioDia;

console.log(`${cantidad} bicicletas ${tipo} por ${plan} = $${total.toLocaleString("es-CO")}`);