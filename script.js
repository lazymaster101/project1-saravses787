function resume () {
    window.location.href = "qualifications.html";
}
function AI () {
    window.location.href = "genai.html";
}
function portfolio () {
    window.location.href = "portfolio.html";
}
function service () {
    window.location.href = "service.html";
}

function resume_HTML () {
    window.location.href = "qualifications_HTML.html";
}
function portfolio_HTML () {
    window.location.href = "portfolio_HTML.html";
}
function service_HTML () {
    window.location.href = "service_HTML.html";
}

function toggleStyleSheet(){
    // Task 1
    // Steps
    // 1 (a) Get style element by ID (hint: getElementById)
    stylesheet = document.getElementById("mainStyleSheet");
    
    // 1 (b) Check the current stylesheet file name. (hint: element.getAttribute)
    filename = stylesheet.getAttribute("href");
   
    // 1 (c) Determine new stylesheet file name
    if (filename == "style.css") {
        filename = "style2.css";
    }
    else{
        filename = "style.css";
    }
   

    // 1 (d) replace stylesheet with new stylesheet (hint: element.setAttribute)

    stylesheet.setAttribute("href", filename);

    // TASK 2
    // 2 (d) For persistence when page is refreshed. save new stylesheet name to localStorage
    // hint: localStorage.setItem(name, value)
    localStorage.setItem("stylesheet", filename);
}


window.onload = function(){
    // TASK 2
    // TODO: Make the last div color persist even when someone refreshes the page.
    
    // Steps
    // 2 (a) get stylesheet name from local storage hint: localStorage.getItem(name)
    stylesheet = localStorage.getItem("stylesheet");
    if (stylesheet == null) {
        stylesheetElement.setAttribute("href", "style.css")
    }
    else{
        // 2 (b) get   html style element by ID
        stylesheetElement = document.getElementById("mainStyleSheet");
        // 2 (c) replace href attribute of html element.
        stylesheetElement.setAttribute("href", stylesheet);
    }
}
