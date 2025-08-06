//variables

let numeroSecreto = Math.floor(Math.random()*10)+1;

let numeroUsuario = 0;
let intentos = 1;
//let palabraVeces ='vez' 
let maximoIntentos = 3;
console.log(numeroSecreto)

while (numeroSecreto != numeroUsuario){// hasta que no aciertes no se va salir  bucle
    numeroUsuario = prompt('Me indicas un numero  entre 1 y 10 por favor');

    console.log(numeroUsuario);
    //  Este codigo realiza la comparacion//
    if (numeroUsuario==numeroSecreto){
        //alert(`acertaste, el  numero es:${numeroUsuario}. lo hiciste en ${intentos} ${palabraVeces}`);
        alert(`acertaste, el  numero es:${numeroUsuario}. lo hiciste en ${intentos} ${intentos == 1 ? "vez": "veces"}`);
    } else{
          if(numeroUsuario > numeroSecreto){
            alert('el numero secreto es menor');
          } else{
            alert('el numero secreto es mayor')
          }
        
        // incrementados el contador cuando no acierta
           // intentos = intentos + 1;
           //intentos += 1;
           intentos ++;
            //palabraVeces = 'veces';
            // Numero maximo de intenstos para esto es el break como si cortaramos un cahja cuando llegamoa a la condicion dada
            if (intentos > maximoIntentos){ 
                alert (`llegaste al numero maximo de  ${maximoIntentos} intentos`);
                break;
          }
    }
}




let edad = prompt("Ingrese su edad:");

if (edad >= 18) {
  console.log("Eres mayor de edad.");
} else {
  console.log("Eres menor de edad.");
}

/*EJERCICO
alert('Bienvenido al juego del número secreto');
let intento = prompt('Elige un número entre 1 y 10');
let numeroecreto = 4;
console.log(intento  == numeroSecreto);
if (intento  == numeroSecreto) {
    alert('Acertaste');
} else {
    alert('El número secreto era ' + numeroecreto);
}
//  

//Muestra una alerta con el mensaje "¡Bienvenida y bienvenido a nuestro sitio web!"//
///alert('Bienvenida y  Bienvenido a nuestro sitio web');

// Declara una variable llamada nombre y asígnale el valor "Lua".
//let nombre = 'Lua';//

// Crea una variable llamada edady asígnale el valor 25.//
//let edad = 25;

//Establece una variable numeroDeVentas y asígnale el valor 50.//
//let numeroDeVentas = 50;

//Establece una variable saldoDisponible y asígnale el valor 1000.//
//let saldoDisponible = 1000;

//Muestra una alerta con el texto "¡Error! Completa todos los campos".//
//alert('Error, completa todos los datos disponibles');


//7 - Declara una variable llamada mensajeDeError y asígnale el valor "¡Error! 
//Completa todos los campos". Ahora muestra una alerta con el valor de la variable mensajeDeError .//
//let mensajeDeError = 'Error, completa todos los campos';
//alert('mensajeDeEror');

//8- Utiliza un prompt para preguntar el nombre del usuario y almacénalo en la variable nombre.
//let nombre = prompt('Nombre del usuario');
//console.log(nombre);

// 9.Pide al usuario que ingrese su edad usando un prompt y almacénala en la variable edad.
//let edad = prompt('Ingrese su Edad');

// Si necesitas ayuda, las soluciones a las actividades estarán disponibles en la sección
//10 - Ahora, si la edad es mayor o igual a 18, muestra una alerta con el mensaje "¡Puedes obtener tu licencia de conducir!".|
//edad = number(edad);
//if (edad >= 18){
//alert ('PUEDES OBTENE SU LICENCIA')
//} 
//else{alert ('no PUEDES OBTENE SU LICENCIA')}


//Pregunta al usuario qué día de la semana es. Si la respuesta es "Sábado" o "Domingo", muestra "
// ¡Buen fin de semana!". De lo contrario, muestra "¡Buena semana!".//*/
  let diaDeLaSemana = prompt('¿Qué día de la semana es?');
if (diaDeLaSemana === 'Sabado' || diaDeLaSemana === 'Domingo') {
    alert('¡Buen fin de semana!');
} else {
    alert('¡Buena semana!');
}
//2. Verifica si un número ingresado por el usuario es positivo o negativo. Muestra una alerta informativa.
let numeroIngresado = prompt('digita un numero');
if(numeroIngresado > 0){
  alert("este numero es positivo")
}
else(numeroIngresado < 0)
  alert('este numero es negativo')

  //Crea un mensaje que informe al usuario sobre el saldo de su cuenta, utilizando un template string para incluir el valor del saldo.
  let valorDeSaldo = prompt('cuanto es tu saldo  ')
  alert (`El saldo de su cuenta es : ${valorDeSaldo}`) // ${} para combianar variables y  numeros


  //Crea un sistema de puntuación para un juego. Si la puntuación es mayor o igual a 100, muestra "¡Enhorabuena, has ganado!".
  //  En caso contrario, muestra "Inténtalo de nuevo para ganar."

  let puntuacion = prompt('cual es tu puntuacion');
if (puntuacion >= 100) {
    console.log('¡Enhorabuena, has ganado!');
} else {
    console.log('Inténtalo de nuevo para ganar.');
}
//. Pide al usuario que ingrese su nombre usando prompt. Luego, muestra una alerta de bienvenida utilizando ese nombre.

  let nombre = prompt('Por favor, ingresa tu nombre');
alert(`¡Bienvenido, ${nombre}!`)


//Hemos llegado a otra lista de actividades (no obligatorias) para que practiques y refuerces aún más tu aprendizaje. ¿Vamos a hacerlo? Desafíos:
//Crea un contador que comience en 1 y vaya hasta 10 usando un bucle 'while'. Muestra cada número.
//Crea un contador que comience en 10 y vaya hasta 0 usando un bucle 'while'. Muestra cada número.
//Crea un programa de cuenta regresiva. Pide un número y cuenta desde 0 hasta ese número utilizando un bucle 'while' en la consola del navegador.
//Crea un programa de cuenta progresiva. Pide un número y cuenta desde 0 hasta ese número utilizando un bucle 'while' en la consola del navegador.
//Si necesitas ayuda, las opciones de solución para las actividades estarán disponibles en la sección "Opinión del instructor".