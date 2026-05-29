// Ejercicio 1
let nombre = 'Diego Ivan Fonseca Conde';
let edad = 35;
let esEstudiante = true;

// Ejercicio 2
let sinValor;
let valorNulo = null;

console.log(`el valor de la variable sinValor es ${sinValor}`);

console.log(`el valor de la variable valorNulo es ${valorNulo}`);

/*
 * 2. Ingreso de Datos por Teclado
 */

// Ejercicio 1
const prompt = require("prompt-sync")();

let anioNacimiento = parseInt(prompt('Ingrese su año de nacimiento : '));
const anioActual = new Date().getFullYear();
edad = anioActual - anioNacimiento;

console.log(`Su edad es : ${edad}`);

//Ejercicio 2

let numero1 = parseInt(prompt("Ingrese numero 1 : "));
let numero2 = parseInt(prompt("Ingrese numero 1 : "));

console.log(`La suma de ${numero1} + ${numero2} = ${numero1+numero2}`)

/*
 * 3. Condicional if
 */

//Ejercicio 1
edad = parseInt(prompt('Ingrese su edad : '));

if(edad >= 18){
    console.log('Puedes entrar');
}else{
    console.log('No puedes entrar');
}

//Ejercicio 2

let numero = parseInt(prompt('Ingrese un número :'));

if( numero > 0 ){
    console.log('Es positivo');
}else if( numero < 0 ){
    console.log('Es negativo');
}else{
    console.log('Es cero');
}


/*
 * 4. Bucle while
 */

// Ejercicio 1

numero = parseInt(prompt('Ingrese un número :'));
let contador = 1;
while( contador <= numero){
    console.log(contador);
    contador++;
}

// Ejercicio 2

let contrasena = '';

while(contrasena != '1234'){
    contrasena = parseInt(prompt('Ingrese la contraseña :'));
} 

console.log('Contraseña correcta');

/*
 * 5. Bucle for
 */

//Ejercicio 1

for(let i = 1; i<=10 ; i++){
    console.log(i);
}

// Ejercicio 2

numero = parseInt(prompt('Ingrese un número :'));

for(let j = 1; j <= 10 ; j++){
    console.log(`${numero} * ${j} = ${numero*j}`);
}