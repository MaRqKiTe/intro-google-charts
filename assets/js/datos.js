// Clase encargada de generar los datos para la gráfica
export class DatosChart {

    // Se ejecuta al crear el objeto
    constructor(cantidad = 5) {
        // Cantidad de valores que se van a generar
        this.cantidad = cantidad;

        // Hora inicial (6:00 AM)
        this.horaInicio = 6;
    }

    // Permite cambiar la cantidad de datos
    setCantidad(cantidad) {
        this.cantidad = cantidad;
    }

    // Devuelve la hora de inicio
    getHoraInicio() {
        return this.horaInicio;
    }

    // Calcula la última hora según la cantidad de datos
    getHoraFin() {
        return this.horaInicio + this.cantidad - 1;
    }

    // Genera los datos de forma aleatoria
    generarFilasAleatorias() {
        const filas = [];

        // Se repite según la cantidad de datos
        for (let i = 0; i < this.cantidad; i++) {
            const hora = this.horaInicio + i;

            filas.push([
                // Hora que se mostrará en la gráfica
                { v: [hora, 0, 0], f: this.formatearHora(hora, 0) },

                // Nivel de motivación (número entero)
                this.generarNumeroAleatorio(1, 10),

                // Nivel de energía (número decimal)
                this.generarDecimalAleatorio(0.2, 10)
            ]);
        }

        return filas;
    }

    // Crea la estructura de datos que necesita la gráfica
    crearDataTable() {
        const data = new google.visualization.DataTable();

        // Se agregan las columnas
        data.addColumn('timeofday', 'Time of Day');
        data.addColumn('number', 'Nivel de motivacion');
        data.addColumn('number', 'Nivel de energia');

        // Se agregan las filas generadas
        data.addRows(this.generarFilasAleatorias());

        return data;
    }

    // Convierte la hora a formato AM/PM
    formatearHora(hora24, minutos = 0) {
        const sufijo = hora24 >= 12 ? 'PM' : 'AM';
        let hora12 = hora24 % 12;

        // Ajusta el formato de las 12
        if (hora12 === 0) {
            hora12 = 12;
        }

        const min = minutos.toString().padStart(2, '0');

        // Ejemplo: 6:00 AM
        return `${hora12}:${min} ${sufijo}`;
    }

    // Genera un número entero aleatorio
    generarNumeroAleatorio(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Genera un número decimal aleatorio
    generarDecimalAleatorio(min, max) {
        return Number((Math.random() * (max - min) + min).toFixed(1));
    }
}