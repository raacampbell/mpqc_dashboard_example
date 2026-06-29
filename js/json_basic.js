// "2026-01-29T16:45:00" → "29/01/26 16:45"
function formatISODate(isoStr) {
    const d = new Date(isoStr);
    const pad = n => String(n).padStart(2, '0');
    return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${String(d.getFullYear()).slice(2)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}


function buildTracesFromMetric(metric, panel) {
    const dates = metric.data.map(row => formatISODate(row[0]));
    const numSeries = metric.variable_names.length - 1;
    return Array.from({ length: numSeries }, (_, i) => ({
        x: dates,
        y: metric.data.map(row => row[i + 1]),
        mode: 'lines+markers',
        name: panel.names[i],
        line: { color: panel.colors[i], width: 2 },
        marker: { color: panel.colors[i], size: 7, symbol: 'circle' },
        hovertemplate: `<b>${panel.names[i]}</b><br>%{x}<br>%{y:.3f}<extra></extra>`,
        connectgaps: false,
    }));
}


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


function setAllVisible(visible) {
    document.querySelectorAll('.panel').forEach(div => {
        const n = div.data ? div.data.length : 0;
        for (let i = 0; i < n; i++) {
            Plotly.restyle(div.id, 'visible', visible ? true : 'legendonly', [i]);
        }
    });
}


function loadAndRender(json, panels) {
    panels.forEach(panel => {
        const metric = json.metrics[panel.metricKey];
        const traces = buildTracesFromMetric(metric, panel);
        renderPanel(panel.divId, traces, panel.title, panel.yLabel);
    });
}


function handleUpload(event, panels) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
        try {
            const json = JSON.parse(e.target.result);
            loadAndRender(json, panels);
            document.getElementById('loaded-filename').textContent = file.name;
        } catch (err) {
            alert('Could not parse JSON: ' + err.message);
        }
    };
    reader.readAsText(file);
}
