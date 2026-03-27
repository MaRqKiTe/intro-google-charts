export class DatosChart {
    constructor(cantidad = 5) {
        this.cantidad = cantidad;
        this.horaInicio = 6;
    }

    setCantidad(cantidad) {
        this.cantidad = cantidad;
    }

    getHoraInicio() {
        return this.horaInicio;
    }

    getHoraFin() {
        return this.horaInicio + this.cantidad - 1;
    }

    generarFilasAleatorias() {
        const filas = [];

        for (let i = 0; i < this.cantidad; i++) {
            const hora = this.horaInicio + i;

            filas.push([
                { v: [hora, 0, 0], f: this.formatearHora(hora, 0) },
                this.generarNumeroAleatorio(1, 10),
                this.generarDecimalAleatorio(0.2, 10)
            ]);
        }

        return filas;
    }

    crearDataTable() {
        const data = new google.visualization.DataTable();

        data.addColumn('timeofday', 'Time of Day');
        data.addColumn('number', 'Nivel de motivacion');
        data.addColumn('number', 'Nivel de energia');

        data.addRows(this.generarFilasAleatorias());

        return data;
    }

    formatearHora(hora24, minutos = 0) {
        const sufijo = hora24 >= 12 ? 'PM' : 'AM';
        let hora12 = hora24 % 12;

        if (hora12 === 0) {
            hora12 = 12;
        }

        const min = minutos.toString().padStart(2, '0');
        return `${hora12}:${min} ${sufijo}`;
    }

    generarNumeroAleatorio(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    generarDecimalAleatorio(min, max) {
        return Number((Math.random() * (max - min) + min).toFixed(1));
    }
}