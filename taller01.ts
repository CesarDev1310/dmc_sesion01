/* comentario en bloque*/
/*
formulario de  contratos de empleados
 */

//INICIALIZAR VARIABLES Y TIPOS
let nombreEmpresa : string = "DMC";
let nombreEmpleado : string = "María";
let edadEmpleado : number = 28;
let sueldo : number = 5000.00;
let esActivo : boolean = false;

//Como o cual es la instrucción para cambiar la edad del empleado:
edadEmpleado = 34;

//FUNCIONES
function calcularBono(arg_sueldo : number, arg_porcentaje : number) : number{
    //Operaciones de la funcion
    const bono : number = arg_sueldo * (arg_porcentaje / 100);
    return arg_sueldo + bono;
}

//Funcion con retorno
function validarActivo(arg_esActivo : boolean){
    //Operaciones de la funcion: validacion
    let valorActivo : boolean = false;
    if(arg_esActivo){
        valorActivo = true;
    }
    return valorActivo;
}

//Funcion con retorno
function validarActivo_v2(arg_esActivo : boolean){
    //Operaciones de la funcion: validacion
    //let valorActivo : boolean = false;
    if(arg_esActivo){
        //valorActivo = true;
        return arg_esActivo;
    }  
    //mas lineas de codigo    
    return arg_esActivo;
}

//Funcion con parametros
function validarMayorEdad(edad:number) : boolean{
    //Operaciones de la funcion: validar si es mayor de edad

    return true;
}

console.log("Bienvenidos DMC");
console.log("El bono es: " + calcularBono(sueldo,15));
console.log("El empleado esta activo ?: " + validarActivo(esActivo));


//RETO COMPLETAR LA FUNCION: validarMayorEdad (AGREGAR LA LOGICA DE VALIDACIÓN DE MAYOR O MENOR DE EDAD)