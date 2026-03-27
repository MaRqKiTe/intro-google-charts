google.charts.load('current', { packages: ['corechart', 'bar'] });
google.charts.setOnLoadCallback(drawTrendlines);

function drawTrendlines() {
    let data = new google.visualization.DataTable();
    data.addColumn('timeofday', 'Time of Day');
    data.addColumn('number', 'Nivel de motivacion');
    data.addColumn('number', 'Nivel de energia');

    data.addRows([
        [{ v: [6, 0, 0], f: '6:00 AM' }, 1, 0.2],
        [{ v: [7, 0, 0], f: '7:00 AM' }, 2, 0.4],
        [{ v: [8, 0, 0], f: '8:00 AM' }, 3, 0.6],
        [{ v: [9, 0, 0], f: '9:00 AM' }, 4, 0.8],
        [{ v: [10, 0, 0], f: '10:00 AM' }, 5, 1],
        [{ v: [11, 0, 0], f: '11:00 AM' }, 6, 1.5],
        [{ v: [12, 0, 0], f: '12:00 PM' }, 7, 2],
        [{ v: [13, 0, 0], f: '1:00 PM' }, 8, 2.5],
        [{ v: [14, 0, 0], f: '2:00 PM' }, 9, 3],
        [{ v: [15, 0, 0], f: '3:00 PM' }, 10, 4],
        [{ v: [16, 0, 0], f: '4:00 PM' }, 9, 5],
        [{ v: [17, 0, 0], f: '5:00 PM' }, 8, 6],
        [{ v: [18, 0, 0], f: '6:00 PM' }, 7, 7],
        [{ v: [19, 0, 0], f: '7:00 PM' }, 6, 8],
        [{ v: [20, 0, 0], f: '8:00 PM' }, 5, 8.5],
        [{ v: [21, 0, 0], f: '9:00 PM' }, 4, 9],
        [{ v: [22, 0, 0], f: '10:00 PM' }, 3, 9.5],
        [{ v: [23, 0, 0], f: '11:00 PM' }, 2, 9.8]
    ]);

    var options = {
        title: 'Motivacion y nivel de energia a lo largo del dia',

        titleTextStyle: {
            color: '#1e88e5',
            fontSize: 28,
            bold: true,
            italic: false,
            fontName: 'Arial'
        },

        trendlines: {
            0: { type: 'linear', lineWidth: 4, opacity: 0.3 },
            1: { type: 'exponential', lineWidth: 4, opacity: 0.3 }
        },

        hAxis: {
            title: 'Hora del dia',
            format: 'h:mm a',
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
            top: 80,
            width: '88%',
            height: '58%'
        },

        height: 750
    };

    var chart = new google.visualization.ColumnChart(document.getElementById('chart_div'));
    chart.draw(data, options);
}