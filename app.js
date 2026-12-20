// We have created a constant variable named `Kelvin` whose value has been initialized to 293 
const kelvin = 293;

//Celsius is obtained by subtracting 273 from Kelvin 
let celsius = kelvin - 273;

//Fahrenheit is calculated by taking the reading in Celsius and multiplying by 9/5 and then adding 32 to the result 
let fahrenheit = celsius*(9/5)+32;
//To round off the value we use the built-in function `floor` in the math library 
fahrenheit = Math.floor(celsius*(9/5)+32);

console.log(`the temperature is ${fahrenheit} degrees Fahrenheit`);

//Converting Celsius to Newton 
let Newton = celsius*(33/100);
//Rounding off the result 
Newton = Math.floor(Newton);

console.log(`the temperature is ${Newton} Newton`);

