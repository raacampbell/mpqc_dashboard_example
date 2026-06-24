// Convert CSV date string "08-Jan-2026 16:14:50" → "08/01/26 16:14"
function formatDate(dateStr) {
    const months = { Jan:'01',Feb:'02',Mar:'03',Apr:'04',May:'05',Jun:'06',
                     Jul:'07',Aug:'08',Sep:'09',Oct:'10',Nov:'11',Dec:'12' };
    const [datePart, timePart] = dateStr.trim().split(' ');
    const [day, mon, year] = datePart.split('-');
    const [hh, mm] = timePart.split(':');
    return `${day}/${months[mon]}/${year.slice(2)} ${hh}:${mm}`;
}


// Read a CSV file and return parsed data.
function readDataFromFile(filePath) {
    return fetch(filePath)
        .then(response => response.text())
        .then(text => {
            const lines = text.trim().split('\n');
            const headers = lines[0].split(',');
            const dates = [];
            const columns = headers.slice(1).map(() => []);

            for (let i = 1; i < lines.length; i++) {
                const parts = lines[i].split(',');
                dates.push(formatDate(parts[0]));
                for (let j = 1; j < parts.length; j++) {
                    const val = parseFloat(parts[j]);
                    columns[j - 1].push(isNaN(val) ? null : val);
                }
            }
            return { headers, dates, columns };
        });
}


// Build traces for a single file descriptor.
function buildTracesFromFile(file) {
    return readDataFromFile(file.filename)
        .then(data => {
            return data.columns.map((yValues, i) => ({
                x: data.dates,
                y: yValues,
                mode: 'lines+markers',
                name: file.names[i],
                line: { color: file.colors[i], width: 2 },
                marker: {
                    color: file.colors[i],
                    size: 7,
                    symbol: file.marker || 'circle',
                },
                hovertemplate: `<b>${file.names[i]}</b><br>%{x}<br>%{y:.3f}<extra></extra>`,
                connectgaps: false,
            }));
        });
}


// Render a single panel div with its own Plotly chart.
function renderPanel(divId, traces, title, yLabel) {
    const layout = {
        title: { text: title, font: { size: 14 } },
        xaxis: {
            type: 'category',
            tickangle: -35,
            ticks: 'outside',
            showline: true,
            mirror: true,
            showgrid: false,
        },
        yaxis: {
            title: { text: yLabel },
            ticks: 'outside',
            showline: true,
            mirror: true,
            gridcolor: '#e8e8e8',
        },
        showlegend: true,
        legend: { orientation: 'h', y: -0.3 },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: '#ffffff',
        margin: { t: 45, b: 100, l: 60, r: 20 },
    };

    Plotly.newPlot(divId, traces, layout, { responsive: true });
}


// Toggle all traces in all panels visible/invisible.
function setAllVisible(visible) {
    document.querySelectorAll('.panel').forEach(div => {
        const n = div.data ? div.data.length : 0;
        for (let i = 0; i < n; i++) {
            Plotly.restyle(div.id, 'visible', visible ? true : 'legendonly', [i]);
        }
    });
}
