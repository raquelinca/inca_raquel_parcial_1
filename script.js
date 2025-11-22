document.getElementById("btnGenerar").addEventListener("click", generar);
document.getElementById("btnLimpiar").addEventListener("click", limpiar);

function generar() {
    const cantidad = document.getElementById("cantidad").value;
    const error = document.getElementById("error");
    const output = document.getElementById("output");

    // Limpia mensajes previos
    error.textContent = "";
    output.innerHTML = "";

    // VALIDACIONES
    if (!cantidad || isNaN(cantidad)) {
        error.textContent = "⚠ Debe ingresar un número válido.";
        return;
    }
    if (cantidad < 1 || cantidad > 50) {
        error.textContent = "⚠ El número debe estar entre 1 y 50.";
        return;
    }

    // Si llega aquí → validación exitosa
    const fib = fibonacciSecuencia(cantidad);
    renderTarjetas(fib);
    mostrarEstadisticas(fib);
}


// ---------------------
// FUNCIONES FIBONACCI
// ---------------------
function fibonacciSecuencia(n) {
    let sec = [0, 1];

    for (let i = 2; i < n; i++) {
        sec[i] = sec[i - 1] + sec[i - 2];
    }
    return sec.slice(0, n);
}

// ---------------------
// RENDER DE TARJETAS
// ---------------------
function renderTarjetas(lista) {
    const output = document.getElementById("output");

    lista.forEach((valor, index) => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("fib-card");

        // Determinar par o impar
        const esPar = valor % 2 === 0;
        tarjeta.classList.add(esPar ? "par" : "impar");

        // Badge
        const badge = document.createElement("div");
        badge.classList.add("badge");
        badge.textContent = esPar ? "PAR" : "IMPAR";
        badge.classList.add(esPar ? "par" : "impar");

        // Fórmula
        let formula = "";
        if (index === 0) formula = "F(0) = 0";
        else if (index === 1) formula = "F(1) = 1";
        else
            formula = `F(${index}) = F(${index - 1}) + F(${index - 2})`;

        tarjeta.innerHTML = `
            <h3>F(${index}) = ${valor}</h3>
            <p>${formula}</p>
        `;

        tarjeta.appendChild(badge);
        output.appendChild(tarjeta);
    });
}

// ---------------------
// ESTADÍSTICAS
// ---------------------
function mostrarEstadisticas(lista) {
    document.getElementById("stats").classList.remove("hidden");

    let pares = lista.filter(n => n % 2 === 0).length;
    let impares = lista.length - pares;
    let suma = lista.reduce((a, b) => a + b, 0);

    document.getElementById("total").textContent = lista.length;
    document.getElementById("pares").textContent = pares;
    document.getElementById("impares").textContent = impares;
    document.getElementById("suma").textContent = suma;
}

// ---------------------
// LIMPIAR TODO
// ---------------------
function limpiar() {
    document.getElementById("cantidad").value = "";
    document.getElementById("error").textContent = "";
    document.getElementById("output").innerHTML = "";
    document.getElementById("stats").classList.add("hidden");
}
