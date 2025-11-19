document.getElementById('btnRetirar').addEventListener('click', retiroHistorial);

let tipoMovimiento = "";
let saldoActual = Number(localStorage.getItem("saldoActual")) || 0;
document.getElementById('saldo').innerText = (saldoActual);

mostrarHistorial();

function retiroHistorial() {
    const movidi = document.getElementById('numeroRetiro').value;
    if (saldoActual == 0) {
        alert("No tienes dinero en tu cuenta")
        return;
    } else if (movidi > saldoActual) {
        alert("No puedes retirar mas del dinero que tienes");
        return;
    } else if (movidi === "") {
        alert("No ingresaste cantidad de retiro");
        return;
    } else if (saldoActual > 0) {
        saldoActual = saldoActual - movidi;
        document.getElementById('saldo').innerText = (saldoActual);
        localStorage.setItem("saldoActual", saldoActual);
    }

    tipoMovimiento = "Retiro";
    const movimiento = { tipoMovimiento, saldoActual, movidi};

    let historial = JSON.parse(localStorage.getItem("historial")) || [];

    historial.push(movimiento);

    localStorage.setItem("historial", JSON.stringify(historial));

    mostrarHistorial();

}

function depositar(movidi) {

    saldoActual = saldoActual + movidi;
    document.getElementById('saldo').innerText = (saldoActual);

    localStorage.setItem("saldoActual", saldoActual);

    tipoMovimiento = "Deposito";
    const movimiento = { tipoMovimiento, saldoActual, movidi };

    let historial = JSON.parse(localStorage.getItem("historial")) || [];

    historial.push(movimiento);

    localStorage.setItem("historial", JSON.stringify(historial));

    mostrarHistorial();

}

function mostrarHistorial() {
    const historial = document.getElementById('historial');
    const resumenes = JSON.parse(localStorage.getItem("historial")) || [];

    let tablaHistorial = `<table>
        <tr>
            <th>Tipo Movimineto</th>
            <th>Saldo</th>
            <th>Movimiento</th>
        </tr>`;
    resumenes.forEach(moved => {
        tablaHistorial += `
        <tr>
            <td> ${moved.tipoMovimiento}</td>
            <td> $${moved.saldoActual}</td>
            <td> $${moved.movidi}</td>
        </tr>
        `;
    });
    tablaHistorial += ` </table> `;

    historial.innerHTML = tablaHistorial;
}