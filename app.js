document.addEventListener('DOMContentLoaded', function() {
    let intentos = 0;
    let listaNumerosSorteados = [];
    let numeroMaximo = 10; // Inicializa numeroMaximo aquí
    let numeroSecreto = generarNumeroSecreto(); // Llama a generarNumeroSecreto después

    function asignarTextoElemento(elemento, texto) {
        let elementoHTML = document.querySelector(elemento);
        elementoHTML.innerHTML = texto;
        return;
    }

    function verificarIntento() {
        let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

        if (numeroDeUsuario === numeroSecreto) {
            asignarTextoElemento('.texto__parrafo',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
            document.getElementById('reiniciar').removeAttribute('disabled');
        } else {
            //El usuario no acertó.
            if (numeroDeUsuario > numeroSecreto) {
                asignarTextoElemento('.texto__parrafo','El número secreto es menor');
            } else {
                asignarTextoElemento('.texto__parrafo','El número secreto es mayor');
            }
            intentos++;
            limpiarCaja();
        }
        return;
    }

    function limpiarCaja() {
        document.querySelector('#valorUsuario').value = '';
    }

    function generarNumeroSecreto() {
        let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

        console.log(numeroGenerado);
        console.log(listaNumerosSorteados);
        //si el numero generado esta en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }

    function condicionesIniciales() {
        asignarTextoElemento('h1','Juego del número secreto!');
        asignarTextoElemento('.texto__parrafo',`Indica un número del 1 al ${numeroMaximo}`);
        numeroSecreto = generarNumeroSecreto();
        intentos = 1;
        console.log(numeroSecreto);

        //si ya sorteamos todos los numeros
        if (listaNumerosSorteados.length == numeroMaximo) {
            asignarTextoElemento('.texto__parrafo','Ya se sortearon todos los numeros posibles ');
        }
    }

    function reiniciarJuego() {
        //limpiar caja
        limpiarCaja();
        //Indicar mensaje de intervalo de números
        //Generar el número aleatorio
        //Inicializar el número intentos
        condicionesIniciales();
        //Deshabilitar el botón de nuevo juego
        document.querySelector('#reiniciar').setAttribute('disabled','true');

    }

    condicionesIniciales(); // Mueve la llamada aquí
}); // Cierra la función anónima