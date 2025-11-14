const prompt = require("prompt-sync")();

function esSoloNumeros(str) {
    return /^[0-9]+$/.test(str);
}

function converTemperatura(temperaturaCelsius) {
    //Convertir a Fahrenheit 
        let temperaturaFahrenheit = ((temperaturaCelsius /0.55)+ 32).toFixed(2);
        console.log(`${temperaturaCelsius} celsius  son ${temperaturaFahrenheit} Fahrenheit`);
    //Convertir a Kelvin
        let temperaturaKelvin = temperaturaCelsius + 273.15;
        console.log(`${temperaturaCelsius} celsius son ${temperaturaKelvin} Kelvin`);
}

function obtenerTemperatura() {
    let temperaturaCelsius = prompt("Ingrese la temperatura en celcius: ");
    
    while(esSoloNumeros(temperaturaCelsius) == false) {
        console.log("Ingrese Solo numeros");
        temperaturaCelsius = prompt("Ingrese la temperatura en celcius: ");
    }
    temperaturaCelsius = parseInt(temperaturaCelsius);
    converTemperatura(temperaturaCelsius);
}

obtenerTemperatura();