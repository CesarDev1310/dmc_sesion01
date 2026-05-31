"use strict";
/* comentario en bloque*/
/*
formulario de  contratos de empleados
 */
Object.defineProperty(exports, "__esModule", { value: true });
//INICIALIZAR VARIABLES Y TIPOS
let nombreEmpresa = "DMC";
let nombreEmpleado = "María";
let edadEmpleado = 28;
let sueldo = 5000.00;
let esActivo = false;
//Como o cual es la instrucción para cambiar la edad del empleado:
edadEmpleado = 34;
//FUNCIONES
function calcularBono(arg_sueldo, arg_porcentaje) {
    //Operaciones de la funcion
    const bono = arg_sueldo * (arg_porcentaje / 100);
    return arg_sueldo + bono;
}
//Funcion con retorno
function validarActivo(arg_esActivo) {
    //Operaciones de la funcion: validacion
    let valorActivo = false;
    if (arg_esActivo) {
        valorActivo = true;
    }
    return valorActivo;
}
//Funcion con retorno
function validarActivo_v2(arg_esActivo) {
    //Operaciones de la funcion: validacion
    //let valorActivo : boolean = false;
    if (arg_esActivo) {
        //valorActivo = true;
        return arg_esActivo;
    }
    //mas lineas de codigo    
    return arg_esActivo;
}
//Funcion con parametros
function validarMayorEdad(edad) {
    //Operaciones de la funcion: validar si es mayor de edad
    return true;
}
console.log("Bienvenidos DMC");
console.log("El bono es: " + calcularBono(sueldo, 15));
console.log("El empleado esta activo ?: " + validarActivo(esActivo));
//RETO COMPLETAR LA FUNCION: validarMayorEdad (AGREGAR LA LOGICA DE VALIDACIÓN DE MAYOR O MENOR DE EDAD)
//# sourceMappingURL=taller01.js.map