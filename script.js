// --- Tema claro/oscuro ---
let isDark = false;
function toggleTheme() {
    isDark = !isDark;
    if (isDark) {
        document.body.style.background = '#23272f';
        document.body.style.color = '#f4f4f4';
        document.querySelectorAll('.left-section, .right-section, .newsletter-image').forEach(e => {
            e.style.background = '#2c313a';
            e.style.borderColor = '#444';
        });
        document.querySelectorAll('.newsletter-download-btn').forEach(e => {
            e.style.background = '#00b4d8';
        });
    } else {
        document.body.style.background = '#f4f4f4';
        document.body.style.color = '#23272f';
        document.querySelectorAll('.left-section, .right-section, .newsletter-image').forEach(e => {
            e.style.background = '#fff';
            e.style.borderColor = '#ccc';
        });
        document.querySelectorAll('.newsletter-download-btn').forEach(e => {
            e.style.background = '#0078d7';
        });
    }
}

// --- Comentarios ---
function addReview() {
    const input = document.getElementById('reviewInput');
    const reviews = document.getElementById('reviews');
    if (input.value.trim() !== '') {
        const div = document.createElement('div');
        div.textContent = input.value;
        div.className = 'user-comment';
        const btn = document.createElement('button');
        btn.textContent = 'Eliminar';
        btn.onclick = function() {
            div.remove();
        };
        div.appendChild(btn);
        reviews.appendChild(div);
        input.value = '';
    }
}

// --- Películas ---
let peliculas = [];
function addMovie() {
    const title = prompt('Título de la película:');
    if (!title) return;
    const img = prompt('URL de la imagen de la película:');
    peliculas.push({title, img});
    renderMovies();
}

function renderMovies() {
    const cont = document.getElementById('movieList');
    if (!cont) return;
    cont.innerHTML = '';
    peliculas.forEach((p, i) => {
        const div = document.createElement('div');
        div.className = 'movie-card';
        const img = document.createElement('img');
        img.src = p.img || 'https://via.placeholder.com/80x80?text=No+img';
        img.alt = p.title;
        img.style.maxWidth = '80px';
        img.style.borderRadius = '8px';
        const t = document.createElement('div');
        t.textContent = p.title;
        const btn = document.createElement('button');
        btn.textContent = 'Eliminar';
        btn.onclick = function() {
            peliculas.splice(i,1);
            renderMovies();
        };
        div.appendChild(img);
        div.appendChild(t);
        div.appendChild(btn);
        cont.appendChild(div);
    });
}

// --- Buscar película ---
function searchMovie() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const cont = document.getElementById('movieList');
    if (!cont) return;
    cont.innerHTML = '';
    peliculas.filter(p => p.title.toLowerCase().includes(query)).forEach((p, i) => {
        const div = document.createElement('div');
        div.className = 'movie-card';
        const img = document.createElement('img');
        img.src = p.img || 'https://via.placeholder.com/80x80?text=No+img';
        img.alt = p.title;
        img.style.maxWidth = '80px';
        img.style.borderRadius = '8px';
        const t = document.createElement('div');
        t.textContent = p.title;
        const btn = document.createElement('button');
        btn.textContent = 'Eliminar';
        btn.onclick = function() {
            peliculas.splice(i,1);
            searchMovie();
        };
        div.appendChild(img);
        div.appendChild(t);
        div.appendChild(btn);
        cont.appendChild(div);
    });
}

// --- Integración de botones ---
window.onload = function() {
    renderMovies();
    // Agregar botón de tema
    if (!document.getElementById('themeBtn')) {
        const btn = document.createElement('button');
        btn.textContent = 'Cambiar tema';
        btn.id = 'themeBtn';
        btn.style.position = 'fixed';
        btn.style.top = '20px';
        btn.style.right = '20px';
        btn.style.zIndex = '1000';
        btn.style.background = '#0078d7';
        btn.style.color = '#fff';
        btn.style.border = 'none';
        btn.style.padding = '10px 18px';
        btn.style.borderRadius = '6px';
        btn.style.cursor = 'pointer';
        btn.onclick = toggleTheme;
        document.body.appendChild(btn);
    }
    // Agregar botón de agregar película
    if (!document.getElementById('addMovieBtn')) {
        const btn = document.createElement('button');
        btn.textContent = 'Agregar película';
        btn.id = 'addMovieBtn';
        btn.style.position = 'fixed';
        btn.style.top = '60px';
        btn.style.right = '20px';
        btn.style.zIndex = '1000';
        btn.style.background = '#00b4d8';
        btn.style.color = '#fff';
        btn.style.border = 'none';
        btn.style.padding = '10px 18px';
        btn.style.borderRadius = '6px';
        btn.style.cursor = 'pointer';
        btn.onclick = addMovie;
        document.body.appendChild(btn);
    }
}

// --- Modificar buscador para películas ---
document.getElementById('searchInput').addEventListener('input', function() {
    searchMovie();
});
// Muestra el botón de descarga debajo de la imagen seleccionada
function showDownloadButton(element) {
    // Elimina cualquier botón de descarga previo
    document.querySelectorAll('.newsletter-download-btn').forEach(btn => btn.remove());

    // Crear el botón
    const btn = document.createElement('button');
    btn.textContent = 'Descargar';
    btn.className = 'newsletter-download-btn';
    btn.style.display = 'block';
    btn.style.margin = '8px auto 0 auto';
    btn.onclick = function(e) {
        e.stopPropagation();
        alert('Descargando imagen...');
    };

    // Insertar el botón justo después de la imagen
    element.parentNode.insertBefore(btn, element.nextSibling);
}
function search() {
    const query = document.getElementById('searchInput').value;
    alert('Buscando: ' + query);
}

function download() {
    alert('Descargando...');
}

function purchase() {
    alert('Compra realizada.');
}

function share() {
    alert('Compartir en redes sociales.');
}

function addReview() {
    const input = document.getElementById('reviewInput');
    const reviews = document.getElementById('reviews');
    if (input.value.trim() !== '') {
        const div = document.createElement('div');
        div.textContent = input.value;
        reviews.appendChild(div);
        input.value = '';
    }
}