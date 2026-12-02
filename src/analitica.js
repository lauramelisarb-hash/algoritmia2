//Dia 1 - Semana1//


//Version ciclos//
// Valor venta//
function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

//Total vendido//
function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total = total + valorVenta(venta);
    }

    return total;
}

//Unidades vendidas//
function unidadesVendidas(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total = total + venta.cantidad;
    }

    return total;
}

//Venta mayor//
function ventaMayor(ventas) {
    let mayor = null;
    
    for (const venta of ventas) {
    
        if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
            }

    return mayor;
}

//Promedio ventas//
function ticketPromedio(ventas) {
    let total = 0;
    let cantidadVentas = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta);
            cantidadVentas++;
        }
    }

    if (cantidadVentas === 0) {
        return 0;
    }

    return total / cantidadVentas;
}

//Ventas por ciudad//
function ventasPorCiudad(ventas, ciudad) {
    let total = 0;

    for (const venta of ventas) {
        if (venta.ciudad.toLowerCase().trim() === ciudad.toLowerCase().trim()) {
            total += valorVenta(venta);
        }
    }

    return total;
}

// - Semana1//

// Version metodos//
// --- versiones con métodos ---
function totalVendidoM(ventas) {
    return ventas.reduce((acumulador, venta) => {
        return acumulador + valorVenta(venta);
    }, 0);
}

function unidadesVendidasM(ventas) {
    return ventas.reduce((acumulador, venta) => {
        return acumulador + venta.cantidad;
    }, 0);
}

function ventasPorCiudadM(ventas, ciudad) {

    const ventasFiltradas = ventas.filter(venta =>
        venta.ciudad.toLowerCase().trim() === ciudad.toLowerCase().trim()
    );
    return ventasFiltradas.reduce((acumulador, venta) => {
        return acumulador + valorVenta(venta);
    }, 0);

}

// --- agrupaciones ---//
function totalPorCiudad(ventas) {

    return ventas.reduce((acumulador, venta) => {

       const ciudad = venta.ciudad.trim().toLowerCase();

        if (!acumulador[ciudad]) {
            acumulador[ciudad] = 0;
        }

        acumulador[ciudad] += valorVenta(venta);

        return acumulador;

    }, {});

}

function unidadesPorProducto(ventas) {

    return ventas.reduce((acumulador, venta) => {

        const producto = venta.producto;

        if (!acumulador[producto]) {
            acumulador[producto] = 0;
        }
        acumulador[producto] += venta.cantidad;

        return acumulador;

    }, {});

}

function topProductosPorValor(ventas, k) {

    const totalProductos = ventas.reduce((acumulador, venta) => {

        const producto = venta.producto;

        if (!acumulador[producto]) {
            acumulador[producto] = 0;
        }

        acumulador[producto] += valorVenta(venta);

        return acumulador;

    }, {});

    const productosArray = Object.entries(totalProductos);

    productosArray.sort((a, b) => b[1] - a[1]);

    return productosArray.slice(0, k);

}

function ventasDelDia(ventas, fecha) {
    return ventas.filter(venta => venta.fecha === fecha);
}   

//Dia 2 semana 1//

//Contadores//
function totalVendidoMedido(ventas, contador) {
    let total = 0;

    for (const venta of ventas) {
        contador.operaciones++;
        total = total + valorVenta(venta);
    }

    return total;
}

function ventaMayorMedida(ventas, contador) {
    let mayor = null;

    for (const venta of ventas) {
        contador.operaciones++; 
        contador.operaciones++;

        if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }

    return mayor;
}

function totalPorCiudadMedido(ventas, contador) {
    return ventas.reduce((acumulador, venta) => {
        contador.operaciones++; 

        const ciudad = venta.ciudad.trim().toLowerCase();

        contador.operaciones++;
        if (!acumulador[ciudad]) {
            acumulador[ciudad] = 0;
        }

        acumulador[ciudad] += valorVenta(venta);

        return acumulador;
    }, {});
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (const venta of ventas) {
        let cantidad = 0;

        for (const otraVenta of ventas) {
            if (venta.cliente === otraVenta.cliente) {
                cantidad++;
            }
        }

        if (cantidad > 1 && !recurrentes.includes(venta.cliente)) {
            recurrentes.push(venta.cliente);
        }
    }

    return recurrentes;
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        const cliente = venta.cliente;

        if (vistos.has(cliente)) {
            recurrentes.add(cliente);
        } else {
            vistos.add(cliente);
        }
    }

    return Array.from(recurrentes);
}

function totalCiudadCadena(ventas, ciudad) {

    const ventasNormalizadas = ventas.map(venta => {
    return {
        ...venta,
        ciudad: venta.ciudad.trim().toLowerCase()
    };
    });
    
    const ventasFiltradas = ventasNormalizadas.filter(venta => {
    return venta.ciudad === ciudad.trim().toLowerCase();
    });

    const valoresVentas = ventasFiltradas.map(venta => {
      return venta.cantidad * venta.precio
    });

    return valoresVentas.reduce((acumulador, valor) => {
    return acumulador + valor;
    }, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {

    let total = 0;

    for (const venta of ventas) {

        const ciudadVenta = venta.ciudad.trim().toLowerCase();

        if (ciudadVenta === ciudad.trim().toLowerCase()) {

            total += valorVenta(venta);

        }
    }

    return total;
}

// Dia 3 semana 1//

function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const venta of ventas) {
        const cliente = venta.cliente;

        if (compras.has(cliente)) {
            compras.set(cliente, compras.get(cliente) + 1);
        } else {
            compras.set(cliente, 1);
        }
    }

    return compras;
}

function clientesRecurrentesMap(ventas) {
    const compras = comprasPorCliente(ventas);
    const recurrentes = [];

    for (const [cliente, cantidad] of compras) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}

//MiniReto 10//

function comboRegalo(catalogo, valor) {

    for (const producto1 of catalogo) {

        for (const producto2 of catalogo) {

            if (producto1 !== producto2 && producto1.precio + producto2.precio === valor) {
                return [producto1, producto2];
            }

        }
    }

    return null;
}

function comboRegaloMap(catalogo, valor) {
    const preciosVistos = new Map();

    for (const producto of catalogo) {
        const complemento = valor - producto.precio;
        if (preciosVistos.has(complemento)){
            return [preciosVistos.get(complemento), producto];
    
        }
        preciosVistos.set(producto.precio, producto);
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const frecuencias = new Map();

    // Primer recorrido: contar productos por ciudad
    for (const venta of ventas) {
        const ciudad = venta.ciudad.trim().toLowerCase();
        const producto = venta.producto;

        if (!frecuencias.has(ciudad)) {
            frecuencias.set(ciudad, new Map());
        }

        const productosCiudad = frecuencias.get(ciudad);

        if (productosCiudad.has(producto)) {
            productosCiudad.set(producto, productosCiudad.get(producto) + 1);
        } else {
            productosCiudad.set(producto, 1);
        }
    }

    // Segundo recorrido: encontrar el producto estrella de cada ciudad
    const resultado = {};

    for (const [ciudad, productos] of frecuencias) {
        let productoEstrella = null;
        let maxVentas = 0;

        for (const [producto, cantidad] of productos) {
            if (cantidad > maxVentas) {
                maxVentas = cantidad;
                productoEstrella = producto;
            }
        }

        resultado[ciudad] = productoEstrella;
    }

    return resultado;
}

function primerClienteUnico(ventas) {
    const frecuencias = new Map();

    // Primer recorrido: contar las apariciones de cada cliente
    for (const venta of ventas) {
        const cliente = venta.cliente;

        if (frecuencias.has(cliente)) {
            frecuencias.set(cliente, frecuencias.get(cliente) + 1);
        } else {
            frecuencias.set(cliente, 1);
        }
    }

    // Segundo recorrido: encontrar el primer cliente que aparece una sola vez
    for (const venta of ventas) {
        const cliente = venta.cliente;

        if (frecuencias.get(cliente) === 1) {
            return cliente;
        }
    }

    return null;
}

function mejorSemanaBruta(dias, k) {
    if (k > dias.length || k <= 0) {
        return null;
    }

    let mejorTotal = 0;
    let diaInicio = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let total = 0;

        for (let j = i; j < i + k; j++) {
            total += dias[j];
        }

        if (total > mejorTotal) {
            mejorTotal = total;
            diaInicio = i + 1;
        }
    }

    return {
        total: mejorTotal,
        diaInicio: diaInicio
    };
}

function mejorSemana(dias, k) {
    if (k > dias.length || k <= 0) {
        return null;
    }

    let total = 0;

    // Calcular la primera ventana
    for (let i = 0; i < k; i++) {
        total += dias[i];
    }

    let mejorTotal = total;
    let diaInicio = 1;

    // Deslizar la ventana
    for (let i = k; i < dias.length; i++) {
        total = total - dias[i - k] + dias[i];

        if (total > mejorTotal) {
            mejorTotal = total;
            diaInicio = i - k + 2;
        }
    }

    return {
        total: mejorTotal,
        diaInicio: diaInicio
    };
}

function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort((a, b) => a.precio - b.precio);

    let izquierda = 0;
    let derecha = ordenados.length - 1;

    let mejorPar = null;
    let mejorSuma = 0;

    while (izquierda < derecha) {
        const suma = ordenados[izquierda].precio + ordenados[derecha].precio;

        if (suma <= presupuesto) {
            if (suma > mejorSuma) {
                mejorSuma = suma;
                mejorPar = [ordenados[izquierda], ordenados[derecha]];
            }

            izquierda++;
        } else {
            derecha--;
        }
    }

    return mejorPar;
}

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    totalVendidoMedido,
    ventaMayorMedida,
    totalPorCiudadMedido,
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    comprasPorCliente,
    comboRegalo,
    comboRegaloMap,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
    
};
