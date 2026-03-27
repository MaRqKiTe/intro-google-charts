export class OpcionesChart {
    constructor() {
        this.baseOptions = {
            title: 'Motivacion y nivel de energia a lo largo del dia',

            titleTextStyle: {
                color: '#1e88e5',
                fontSize: 24,
                 bold: true,
                italic: false,
                fontName: 'Inter'
            },

            tooltip: {
                isHtml: false,
                trigger: 'focus'
            },

            focusTarget: 'category',

            trendlines: {
                0: { type: 'linear', lineWidth: 4, opacity: 0.3 },
                1: { type: 'exponential', lineWidth: 4, opacity: 0.3 }
            },

            hAxis: {
                title: 'Hora del dia',
                format: 'h:mm a',
                textStyle: {
                    fontSize: 12,
                    color: '#3d4dcc',
                    fontName: 'Arial'
                },
                titleTextStyle: {
                    fontSize: 16,
                    bold: true,
                    italic: true,
                    color: '#3d4dcc',
                    fontName: 'Arial'
                },
                slantedText: true,
                slantedTextAngle: 55,
                showTextEvery: 1
            },

            vAxis: {
                title: 'Calificacion (Escala del 1 al 10)',
                minValue: 0,
                maxValue: 10,
                textStyle: {
                    fontSize: 14,
                    color: '#3d4dcc',
                    fontName: 'Arial'
                },
                titleTextStyle: {
                    fontSize: 16,
                    bold: true,
                    italic: true,
                    color: '#3d4dcc',
                    fontName: 'Arial'
                }
            },

            legend: {
                position: 'bottom',
                alignment: 'center',
                textStyle: {
                    fontSize: 14,
                    color: '#222',
                    fontName: 'Arial'
                }
            },

            bar: {
                groupWidth: '70%'
            },

            chartArea: {
                 left: 90,
                 top: 70,
                 width: '88%',
                 height: '66%'
            },


            animation: {
                startup: true,
                duration: 700,
                easing: 'out'
            },

            explorer: {
                actions: ['dragToZoom', 'rightClickToReset'],
                axis: 'horizontal',
                keepInBounds: true
            },

            height: 640
        };
    }

    obtenerOpciones(horaInicio, horaFin) {
        const options = structuredClone(this.baseOptions);

        options.hAxis.ticks = this.generarTicksCada30Min(horaInicio, horaFin);

        options.hAxis.viewWindow = {
            min: [horaInicio - 1, 0, 0],
            max: [horaFin, 30, 0]
        };

        return options;
    }

    generarTicksCada30Min(horaInicio, horaFin) {
        const ticks = [];

        for (let hora = horaInicio - 1; hora <= horaFin; hora++) {
            ticks.push({ v: [hora, 0, 0], f: this.formatearHora(hora, 0) });
            ticks.push({ v: [hora, 30, 0], f: this.formatearHora(hora, 30) });
        }

        return ticks;
    }

    formatearHora(hora24, minutos) {
        let horaNormalizada = hora24;

        if (horaNormalizada < 0) {
            horaNormalizada += 24;
        }

        const sufijo = horaNormalizada >= 12 ? 'PM' : 'AM';
        let hora12 = horaNormalizada % 12;

        if (hora12 === 0) {
            hora12 = 12;
        }

        const min = minutos.toString().padStart(2, '0');
        return `${hora12}:${min} ${sufijo}`;
    }
}