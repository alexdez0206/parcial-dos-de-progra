// Botón descargar
function descargar() {
    alert("La descarga ha comenzado...");
}

// Botón comprar
function comprar() {
    alert("Has comprado este contenido.");
}

// Compartir
function compartir() {
    alert("Enlace compartido en tus redes sociales.");
}

// Agregar reseña de usuario
function agregarReview() {
    const input = document.getElementById("review-input");
    const lista = document.getElementById("review-list");

    if (input.value.trim() === "") {
        alert("Escribe una reseña antes de agregar.");
        return;
    }

    const li = document.createElement("li");
    li.textContent = input.value;
    lista.appendChild(li);
    input.value = "";
}
