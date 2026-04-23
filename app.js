//  * 1. División segura
//  * Objetivo: Dividir dos números evitando errores por división por cero
//  */
// function dividir(a, b) {
// TODO: validar tipos
// TODO: evitar división por 0
// }

const dividir = (a, b) => {
    if (typeof a === "number" && typeof b === "number" && b !== 0) {
        return console.log(a / b)
    } else {
        return console.log("Operación inválida")
    }
}

dividir(4, 2)

//Respuesta más optimizada
// const dividir = (a, b) => {
//     if (typeof a !== "number" || typeof b !== "number") {
//         return "Error: deben ser números";
//     }

//     if (b === 0) {
//         return "Error: no se puede dividir por 0";
//     }

//     return a / b;
// }

//______________________________________________________________

// * 2. Parseo seguro de JSON
//  * Objetivo: Recibir un string JSON y devolver objeto o error controlado
//  */
// function parsearJSON(texto) {
// TODO: usar try/catch con JSON.parse
// }

function parsearJSON(texto) {
    try {
        return console.log(JSON.parse(texto))
    } catch (error) {
        console.log("Error")
    }
}

// parsearJSON('{"nombre":"Tomas","edad":20}')
parsearJSON('{nombre:"Tomas",edad:20}')

// const json1 = '{"nombre":"Tomas","edad":20}';
// const json3 = '{nombre:"Tomas",edad:20}'; // faltan comillas en claves

//____________________________________________________________

//  * 3. Búsqueda en array
//  * Objetivo: Buscar un elemento en un array y lanzar error si no existe
//  */
// function buscarElemento(array, elemento) {
  // TODO: validar array
 // TODO: lanzar error si no se encuentra
// }

function buscarElemento(array, elemento) {
    if(Array.isArray(array) && array.includes(elemento)) {
        return console.log("El elemento se encuentra en el array")
    } else {
        return console.log("Error, el elemento no se encuentra en el array")
    }
}

//buscarElemento(['rojo', 'azul', 'amarillo', 'verde'], "azul")
 buscarElemento(['rojo', 'azul', 'amarillo', 'verde'], "violeta")

 //________________________________________________________
//   * 4. Validación de edad
//  * Objetivo: Validar que la edad sea número y mayor a 0
//  */
// function validarEdad(edad) {
//    TODO: lanzar errores personalizados
// }

function validarEdad(edad) {
    if(typeof edad === "number" && edad > 0) {
return console.log ("Edad validada")
    } else {
        console.log("Error: edad no válida")
    }
}

validarEdad(30)

//______________________________________________________
//  * 5. Suma de números desde argumentos de Node
//  * Objetivo: leer process.argv y sumar números
//  */
// function sumarArgumentos() {
//    TODO: manejar NaN
//    TODO: validar que haya argumentos
//   const args = process.argv.slice(2);
// }

function sumarArgumentos () {
    const args = process.argv.slice(2)
    
}
