// Se importan las clases que se van a usar en la aplicación
import { DatosChart } from './datos.js';
import { OpcionesChart } from './opciones.js';
import { GraficaChart } from './graficar.js';
import { FaviconManager } from './favicon.js';

// Se carga la librería de Google Charts
google.charts.load('current', { packages: ['corechart', 'bar'] });

// Cuando la librería termina de cargar, se ejecuta esta función
google.charts.setOnLoadCallback(inicializarAplicacion);

// Función principal de la aplicación
function inicializarAplicacion() {
    // Se obtiene la barra deslizante del HTML
    const slider = document.getElementById('cantidadValores');

    // Se obtiene el elemento donde se muestra el número seleccionado
    const cantidadTexto = document.getElementById('cantidadTexto');

    // Se crea el objeto para cargar el favicon dinámicamente
    const faviconManager = new FaviconManager('./assets/img/logooo.png');

    // Se manda llamar la función que coloca el favicon en la página
    faviconManager.cargarFavicon();

    // Se crea el objeto que manejará los datos de la gráfica
    const datosChart = new DatosChart(Number(slider.value));

    // Se crea el objeto que contiene las opciones de diseño de la gráfica
    const opcionesChart = new OpcionesChart();

    // Se crea el objeto que dibuja la gráfica en el contenedor chart_div
    const graficaChart = new GraficaChart('chart_div');

    // Esta función actualiza y vuelve a dibujar la gráfica
    function actualizarGrafica() {
        // Se toma el valor actual de la barra deslizante
        const cantidad = Number(slider.value);

        // Se muestra ese valor en pantalla
        cantidadTexto.textContent = cantidad;

        // Se actualiza la cantidad de datos que se van a generar
        datosChart.setCantidad(cantidad);

        // Se crean los nuevos datos para la gráfica
        const data = datosChart.crearDataTable();

        // Se obtienen las opciones de la gráfica
        const options = opcionesChart.obtenerOpciones(
            datosChart.getHoraInicio(),
            datosChart.getHoraFin()
        );

        // Se dibuja la gráfica con los nuevos datos y opciones
        graficaChart.dibujar(data, options);
    }

    // Activa los eventos de interacción de la gráfica
    graficaChart.activarEventos();

    // Cada vez que se mueve la barra, la gráfica se actualiza
    slider.addEventListener('input', actualizarGrafica);

    // Si la ventana cambia de tamaño, la gráfica también se vuelve a dibujar
    window.addEventListener('resize', actualizarGrafica);

    // Dibuja la gráfica por primera vez al abrir la página
    actualizarGrafica();
}