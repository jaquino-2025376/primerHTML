let carrito = [];
let total = 0;

function iniciarSesion(){
    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;

    if (usuario === "admin" && password === "1234") {
        document.getElementById("login").style.display = "none";
        document.getElementById("tienda").style.display = "block";
        localStorage.setItem("sesion", "activa");
    } else {
        document.getElementById("mensajeLogin").innerText = "Usuario o contraseña incorrectos";
    }
}

window.onload = function(){
    mostrarTodos();
}

function mostrarTodos(){
    let productos = document.querySelectorAll(".producto");
    productos.forEach(p => p.style.display = "block");
}

function mostrarCategoria(categoria) {
    let productos = document.querySelectorAll(".producto");
    productos.forEach(p => p.style.display = "none");

    let seleccionados = document.querySelectorAll("." + categoria);
    seleccionados.forEach(p => p.style.display = "block");
}

function agregarAlCarrito(nombre, precio){
    carrito.push({nombre, precio});
    total += precio;

    actualizarCarrito();
}

function actualizarCarrito(){
    let lista = document.getElementById("listaCarrito");
    lista.innerHTML = "";

    carrito.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.nombre + " - $" + item.precio;
        lista.appendChild(li);
    });

    document.getElementById("total").textContent = total.toFixed(2);
    document.getElementById("contador").textContent = carrito.length;
}

function vaciarCarrito(){
    carrito = [];
    total = 0;
    actualizarCarrito();
}

function toggleCarrito(){
    document.getElementById("carrito").classList.toggle("activo");
}

function toggleDarkMode(){
    document.body.classList.toggle("dark");
}
