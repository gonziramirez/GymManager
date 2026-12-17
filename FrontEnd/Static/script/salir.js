function salir(){
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/index.html";
}

function ingreso(){
    window.open("/ingreso.html")
}