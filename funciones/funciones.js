/*
let esPar = (n) => {
    return n % 2 === 0; 
}

console.log(esPar(2));
console.log(esPar(53));*/

/*
const numeros = [1, 2, 3, 4];
const numerosX2 = numeros.map((numero) => numero * 2);
console.log(numerosX2);
*/

/*
const numeros = [3, 8, 1, 6, 10];
const filtroNumeros = numeros.filter(numero => numero > 5);
console.log(filtroNumeros);
*/

/*
const numeros = [1, 2, 3, 4];
const suma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);
console.log(suma);
*/

/*function ejecutarCallback(callback) {
    setTimeout(() => {
        callback();
    }, 2000);
};

ejecutarCallback(() => {
    console.log("Calback ejecutado");
});

*/

const numeros = [5, 12, 8, 15, 3];

const filtro = numeros.filter(numero => numero > 10)
const multiplicacionNumeros = filtro.map(numero => numero * 2);
const sumaNumerosFinal = multiplicacionNumeros.reduce((acum, numero) => acum + numero, 0);

console.log(sumaNumerosFinal);
