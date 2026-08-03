# MPQC longitudinal dashboard
An HTML dashboard with interactive Plotly charts of longitudinal MPQC data, loaded from a JSON file.

## Running locally will require a web server
To test this, you will need to set up a local webserver, otherwise the javascript will not run due to security restrictions imposed by the browser.

The easiest way to install a local server is Python's SimpleHTTPServer. 
e.g.

```
conda create -n httpserver python=3.9
conda activate httpserver
pip install simple-http-server
```

### Start the web server
* Navigate to the folder where your HTML file is located using the command prompt or terminal.
* Start the web server in that directory: `python -m http.server` (`-m` runs a library or module as a script)
* Access the HTML file through the local web server: Open your web browser and visit [http://localhost:8000](http://localhost:8000) 


![](Screenshot_2026-06-24.png)

## Data
The page loads `mpqc_longitudinal_data/mpqc_dashboard.json` by default. Use the "Load JSON…" button
to load a different file without needing a server restart — make a copy of the JSON, edit it, then
load it and the contents of the webpage will update.

## Helpful things

### To host on GH pages
[https://chenhuijing.com/blog/revealjs-and-github-pages/](https://chenhuijing.com/blog/revealjs-and-github-pages/)

### To help edit live HTML
[https://phcode.dev/](https://phcode.dev/)
