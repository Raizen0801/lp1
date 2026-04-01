let saldo = 1000;
function depositar() {
    let monto = parseFloat(document.getElementById("deposito").value);
    saldo = saldo + monto;
    document.getElementById("res").innerText = saldo;
    alert("Deposito exitoso. Saldo Nuevo es: $" + saldo)
}
function retirar() {
    let monto = parseFloat(document.getElementById("retiro").value);
    saldo = saldo - retiro;
    document.getElementById("res").innerText = saldo;
    alert("Retiro exitoso. Saldo Nuevo es: $" + saldo)
}