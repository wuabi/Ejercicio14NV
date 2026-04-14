const txtNombre = document.getElementById('txtNombre');
const txtLibro = document.getElementById('txtLibro');
const txtDias = document.getElementById('txtDias');
const txtMulta = document.getElementById('txtMulta');
const btnAgregar = document.getElementById('btnAgregar');
const detallePrestamo = document.getElementById('detallePrestamo');
const lblTotalP = document.getElementById('lblTotalP');
const lblTotalM = document.getElementById('lblTotalM');
const lblMas = document.getElementById('lblMas');
const mensaje = document.getElementById('mensaje');

let contador = 0;
let totalMultas = 0;
let mate = 0;
let historia = 0;
let progra = 0;

btnAgregar.addEventListener('click', agregarPrestamo);

function agregarPrestamo(){

    const nombre = txtNombre.value.trim();
    const libro = txtLibro.value;
    const diasA = txtDias.value.trim();
    const multaA = txtMulta.value.trim();

    if(nombre === '' || libro === '' || diasA === '' || multaA === ''){
        mensaje.textContent = "Por favor, complete todos los campos.";
        return;
    }

    const dias = parseInt(diasA);
    const multa = parseFloat(multaA);

    if(isNaN(dias) || dias <= 0 || isNaN(multa) || multa < 0){
        mensaje.textContent = "Datos no validos.";
        return;
    }

    mensaje.textContent = "";

    let multaTotal = 0;

    if(dias > 7){
        multaTotal = (dias - 7) * multa;
    }

    contador++;
    totalMultas += multaTotal;

    if(libro === "Matematica"){
        mate++;
    } else if(libro === "Historia"){
        historia++;
    } else if(libro === "Programacion"){
        progra++;
    }

    const fila = document.createElement('tr');

    fila.innerHTML = `
        <td>${contador}</td>
        <td>${nombre}</td>
        <td>${libro}</td>
        <td>${dias}</td>
        <td>${multaTotal.toFixed(2)}</td>
    `;

    detallePrestamo.appendChild(fila);

    let mas = "";

    if(mate > historia && mate > progra){
        mas = "Matematica";
    } else if(historia > mate && historia > progra){
        mas = "Historia";
    } else if(progra > mate && progra > historia){
        mas = "Programacion";
    } else{
        mas = "Empate";
    }

    lblTotalP.textContent = contador;
    lblTotalM.textContent = totalMultas.toFixed(2);
    lblMas.textContent = mas;

    limpiar();
}

function limpiar(){
    txtNombre.value = "";
    txtLibro.value = "";
    txtDias.value = "";
    txtMulta.value = "";
}