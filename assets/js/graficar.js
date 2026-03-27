export class GraficaChart {
    constructor(contenedorId) {
        this.contenedorId = contenedorId;
        this.chart = new google.visualization.ColumnChart(
            document.getElementById(this.contenedorId)
        );
    }

    dibujar(data, options) {
        this.chart.draw(data, options);
    }

    activarEventos() {
        google.visualization.events.addListener(this.chart, 'select', () => {
            const seleccion = this.chart.getSelection();

            if (seleccion.length > 0) {
                console.log('Elemento seleccionado:', seleccion[0]);
            }
        });
    }
}