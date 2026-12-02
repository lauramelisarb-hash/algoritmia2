
// PRUEBAS DE ANALITICA//

const ventas = require("./datos");

const {
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    ventasPorCiudad,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    clientesRecurrentesMap,
    comboRegalo,
    comboRegaloMap,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,

} = require("./analitica");

const { generarVentas } = require("./generador");

const { catalogo } = require("./catalogo");

console.log("\nTOTAL VENDIDO");
console.log(totalVendido(ventas));
console.log(totalVendidoM(ventas));


console.log("\nUNIDADES VENDIDAS");
console.log(unidadesVendidas(ventas));
console.log(unidadesVendidasM(ventas));


console.log("\nVENTAS POR MEDELLÍN");
console.log(ventasPorCiudad(ventas, "Medellín"));
console.log(ventasPorCiudadM(ventas, "Medellín"));


console.log("\nTOTAL POR CIUDAD");
console.log(totalPorCiudad(ventas));


console.log("\nUNIDADES POR PRODUCTO");
console.log(unidadesPorProducto(ventas));


console.log("\nTOP 3 PRODUCTOS POR VALOR");
console.log(topProductosPorValor(ventas, 3));


console.log("\nVENTAS DEL DÍA");
console.log(ventasDelDia(ventas, "2026-09-06"));


console.log("\nCLIENTES RECURRENTES");
console.log(clientesRecurrentes(ventas));


// ==========================================
// PRUEBA DEL GENERADOR
// ==========================================

console.log("\nPRUEBA DEL GENERADOR");

const ventasGeneradas = generarVentas(5);

console.log(ventasGeneradas);
console.log("Cantidad generada:", ventasGeneradas.length);

const ventasPrueba = generarVentas(10000);

const resultadoCadena = totalCiudadCadena(ventasPrueba, "Medellín");

const resultadoUnaPasada = totalCiudadUnaPasada(ventasPrueba, "Medellín");

console.log("Versión encadenada:", resultadoCadena);
console.log("Versión una pasada:", resultadoUnaPasada);

console.log("¿Los resultados son iguales?", resultadoCadena === resultadoUnaPasada);


const resultadoOriginal = clientesRecurrentes(ventas);
const resultadoSet = clientesRecurrentesSet(ventas);
const resultadoMap = clientesRecurrentesMap(ventas);

console.log("\n===== COMBO REGALO =====");
console.log(comboRegalo(catalogo, 87000));

// ==================================
// PRUEBAS: COMBO REGALO CON MAP
// ==================================

console.log("\n===== COMBO REGALO CON MAP =====");

console.log("\nTarjeta de $87.000:");
console.log(comboRegaloMap(catalogo, 87000));

console.log("\nTarjeta de $61.000:");
console.log(comboRegaloMap(catalogo, 61000));

console.log("\nTarjeta de $200.000:");
console.log(comboRegaloMap(catalogo, 200000));

// ==================================
// PRUEBA: PRODUCTO ESTRELLA POR CIUDAD
// ==================================

console.log("\n===== PRODUCTO ESTRELLA POR CIUDAD =====");
console.log(productoEstrellaPorCiudad(ventas));

// ==================================
// PRUEBA: PRIMER CLIENTE UNICO
// ==================================

console.log("\n===== PRIMER CLIENTE UNICO =====");
console.log(primerClienteUnico(ventas));

const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

console.log("MEJOR SEMANA - FUERZA BRUTA");
console.log(mejorSemanaBruta(ventasDiarias, 7));

console.log("FUERZA BRUTA:");
console.log(mejorSemanaBruta(ventasDiarias, 7));

console.log("VENTANA DESLIZANTE:");
console.log(mejorSemana(ventasDiarias, 7));

console.log("\nPAR MÁS CERCANO");

console.log("Presupuesto 100.000:");
console.log(parMasCercano(catalogo, 100000));

console.log("Presupuesto 140.000:");
console.log(parMasCercano(catalogo, 140000));

console.log("Presupuesto 40.000:");
console.log(parMasCercano(catalogo, 40000));