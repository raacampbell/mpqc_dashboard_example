# Minimal example HTML dashboard
This will generate a webpage with interactive plots of longitudinal data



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

## JSON Version
The default version loads the .csv files in the data folder. 
The JSON version (`json_with_upload.html`, linked to via the top of the basic webpage) loads a version that accepts the `.json` file from the data folder. This file contains all information in the csv files plus the information from the `.yml` and it has a load button. 
So you can make a copy of the `.json`, edit it, then load it and the contents of the webpage will update. 


## Helpful things

### To host on GH pages
[https://chenhuijing.com/blog/revealjs-and-github-pages/](https://chenhuijing.com/blog/revealjs-and-github-pages/)

### To help edit live HTML
[https://phcode.dev/](https://phcode.dev/)
