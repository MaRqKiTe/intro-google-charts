import { DatosChart } from './datos.js';
import { OpcionesChart } from './opciones.js';
import { GraficaChart } from './graficar.js';
import { FaviconManager } from './favicon.js';

google.charts.load('current', { packages: ['corechart', 'bar'] });
google.charts.setOnLoadCallback(inicializarAplicacion);

function inicializarAplicacion() {
    const slider = document.getElementById('cantidadValores');
    const cantidadTexto = document.getElementById('cantidadTexto');

    const faviconManager = new FaviconManager('./assets/img/favicon.png');
    faviconManager.cargarFavicon();

    const datosChart = new DatosChart(Number(slider.value));
    const opcionesChart = new OpcionesChart();
    const graficaChart = new GraficaChart('chart_div');

    function actualizarGrafica() {
        const cantidad = Number(slider.value);

        cantidadTexto.textContent = cantidad;
        datosChart.setCantidad(cantidad);

        const data = datosChart.crearDataTable();
        const options = opcionesChart.obtenerOpciones(
            datosChart.getHoraInicio(),
            datosChart.getHoraFin()
        );

        graficaChart.dibujar(data, options);
    }

    graficaChart.activarEventos();

    slider.addEventListener('input', actualizarGrafica);
    window.addEventListener('resize', actualizarGrafica);

    actualizarGrafica();
}