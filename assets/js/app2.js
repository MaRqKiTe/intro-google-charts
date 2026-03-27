import { obtenerDatos } from './entrada.js';
import { sumar } from './operaciones.js';

document.getElementById("btnSumar").addEventListener("click", () => {
    
    let { num1, num2 } = obtenerDatos();
    
    const resultado = sumar(num1, num2);

    document.getElementById("resultado").textContent = "Resultado: " + resultado;
});