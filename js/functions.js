// Convert CSV date string "08-Jan-2026 16:14:50" → "08/01/26 16:14"
function formatDate(dateStr) {
    const months = { Jan:'01',Feb:'02',Mar:'03',Apr:'04',May:'05',Jun:'06',
                     Jul:'07',Aug:'08',Sep:'09',Oct:'10',Nov:'11',Dec:'12' };
    const [datePart, timePart] = dateStr.trim().split(' ');
    const [day, mon, year] = datePart.split('-');
    const [hh, mm] = timePart.split(':');
    return `${day}/${months[mon]}/${year.slice(2)} ${hh}:${mm}`;
}


// Read a CSV file and return a promise resolving to { headers, dates, columns }
// where dates is an array of formatted x-labels and columns is an array of
// y-value arrays (one per data column after the Date column).
function readDataFromFile(filePath) {
    return fetch(filePath)
        .then(response => response.text())
        .then(text => {
            const lines = text.trim().split('\n');

            // First row contains column headers
            const headers = lines[0].split(',');

            const dates = [];
            const columns = headers.slice(1).map(() => []);

            for (let i = 1; i < lines.length; i++) {
                const parts = lines[i].split(',');
                dates.push(formatDate(parts[0]));
                for (let j = 1; j < parts.length; j++) {
                    const val = parseFloat(parts[j]);
                    // Plotly skips null values, preserving gaps for missing data
                    columns[j - 1].push(isNaN(val) ? null : val);
                }
            }

            return { headers, dates, columns };
        });
}


// Build Plotly traces from a file descriptor:
//   { filename, names[], colors[] }
// Returns a promise resolving to an array of trace objects (one per data column).
function buildTracesFromFile(file) {
    return readDataFromFile(file.filename)
        .then(data => {
            return data.columns.map((yValues, i) => ({
                x: data.dates,
                y: yValues,
                mode: 'lines+markers',
                name: file.names[i],
                marker: { color: file.colors[i] },
            }));
        });
}
