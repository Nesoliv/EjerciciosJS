/** 2. Create a variable to store a numeric grade (1 - 20).
 * Write a conditional statement that prints:
 *    "Approved" if the grade is 11 or higher.
 *    "Failed" if the grade is lower than 11.
 * 
 *    Optional: Add conditionals to print:
 *      "A++" if the grade is 18 or higher.
 *      "A" if the grade is between 16 and 17.
 *      "B" if the grade is between 14 and 15.
 *      "C" if the grade is between 11 and 13.
 *      "D" if the grade is 10 or lower.
 */

let num = 20;
if((num >= 11) && (num <= 20)) {
    console.log("Approved");
} else{
    console.log("Failed")
}

/**
 * 3. Craeate a variable called dayOfWeek (1 - 7).
 * Write a conditional statement that prints the name of the day
 * corresponding to the number (1 = Monday, 2 = Tuesday, etc.).
 */

dayOfWeek = 3;
if(dayOfWeek == 1){
    console.log("Lunes");
} else if(dayOfWeek == 2){
    console.log("Martes")
} else if(dayOfWeek == 3){
    console.log("Miercoles")
} else if(dayOfWeek == 4){
    console.log("Jueves")
} else if(dayOfWeek == 5){
    console.log("Viernes")
} else if(dayOfWeek == 6){
    console.log("Sabado")
} else if(dayOfWeek == 7){
    console.log("Domingo")
} else{
    console.log("Selecciona un numero entre 1 y 7")
}

/**
 * 4. (LEGENDARY EXCERSISE) Create a variable to store the birthdate of a person and prints
 * the corresponding zodiacal sign based on the birthdate.
 */


/**
/ 1. Declare three variables to store numbers and compare them to find the largest
let a = 10, b = 25, c = 15;



// 2. Declare three variables to store number and determine what kind of triangle they would be.

// 3. Create a simple login system that compare an username and password with constant values and allows the access if both coincide
// Optional: Generate a customized message based on which value fails, if any.

// 4. Determine tax bracked based on income according to:
// - Less or equal to 1000: 0% tax
// - Less or equal to 3000: 10% tax
// - Less or equal to 6000: 20% tax
// - Everything above: 30% tax
 */

let a = 10, b = 25, c = 75;
if(a > b && a > c){
    console.log(a)
} else if(b > a && b > c){
    console.log(b)
} else{
    console.log(c)
}

a = 10;
b = 20;
c = 20;
if(a == b && a == c && c == b && b == a){
    console.log("Esto seria un triangulo equilatero")
} else if(a === b || b === c || c === a || c === b ){
    console.log("Este es un isósceles")
} else{
    console.log("Triangulo escaleno")
}

const username = "solcito"
const password = "sol"
if(username === "solcito" && password === "sol"){
    console.log("Success")
} else{
    console.log("Usuario o contraseña incorrectos")
}

let income = 7000
let tax = 30
let result;
if(income >= 3000){
    result = (income * tax / 100);
    console.log("El impuesto seria ", + result);
} else if(income > 6000 && tax == 30){
    result = (income * tax / 100)
    console.log("El impuesto seria ", + result)
} else{
    console.log("Calculo de impuesto incorrecto")
}
