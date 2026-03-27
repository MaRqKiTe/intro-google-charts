// Clase encargada de crear y mostrar la gráfica
export class GraficaChart {

    // El constructor se ejecuta cuando se crea el objeto
    constructor(contenedorId) {
        // Se guarda el id del contenedor donde se va a dibujar la gráfica
        this.contenedorId = contenedorId;

        // Se crea la gráfica tipo columnas dentro del contenedor indicado
        this.chart = new google.visualization.ColumnChart(
            document.getElementById(this.contenedorId)
        );
    }

    // Esta función dibuja la gráfica en pantalla
    dibujar(data, options) {
        // Se le pasan los datos y las opciones de diseño
        this.chart.draw(data, options);
    }

    // Esta función activa eventos para interactuar con la gráfica
    activarEventos() {
        // Se agrega un evento que se ejecuta cuando el usuario hace clic en la gráfica
        google.visualization.events.addListener(this.chart, 'select', () => {

            // Se obtiene el elemento que el usuario seleccionó
            const seleccion = this.chart.getSelection();

            // Si hay algo seleccionado
            if (seleccion.length > 0) {

                // Se muestra en consola la información del elemento seleccionado
                console.log('Elemento seleccionado:', seleccion[0]);
            }
        });
    }
}