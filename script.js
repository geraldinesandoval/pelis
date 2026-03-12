const API_KEY = '5482e8391aefd0fa288714de75f124b2'; 
const URL_BASE = 'https://api.themoviedb.org/3';
const URL_IMG = 'https://image.tmdb.org/t/p/w500';

const contenedor = document.getElementById('contenedorPeliculas');
const buscador = document.getElementById('inputBuscador');
const tituloSeccion = document.getElementById('tituloSeccion');

async function pedirDatos(url) {
    try {
        const respuesta = await fetch(url);
        
        if (!respuesta.ok) {
            throw new Error(`Error de API: ${respuesta.status}`);
        }
        
        const datos = await respuesta.json();
        mostrarPeliculas(datos.results);
    } catch (error) {
        console.error("Hubo un fallo crítico:", error);
        contenedor.innerHTML = `<p class="text-danger">Error al cargar datos. Revisa la consola.</p>`;
    }
}

function mostrarPeliculas(peliculas) {
    contenedor.innerHTML = ''; 
    
    peliculas.forEach(peli => {
        const rutaImagen = peli.poster_path ? URL_IMG + peli.poster_path : 'https://via.placeholder.com/500x750?text=Sin+Imagen';
        
        const div = document.createElement('div');
        div.className = 'col-6 col-md-4 col-lg-3 mb-4';
        div.innerHTML = `
            <div class="card h-100" onclick="verDetalle(${peli.id})">
                <img src="${rutaImagen}" class="card-img-top" alt="${peli.title}">
                <div class="card-body">
                    <h6 class="card-title text-truncate">${peli.title}</h6>
                    <small class="text-warning">★ ${peli.vote_average}</small>
                </div>
            </div>
        `;
        contenedor.appendChild(div);
    });
}

buscador.addEventListener('input', (e) => {
    const texto = e.target.value;
    if (texto.length > 2) {
        tituloSeccion.innerText = `Resultados para: ${texto}`;
        pedirDatos(`${URL_BASE}/search/movie?api_key=${API_KEY}&language=es-MX&query=${texto}`);
    } else if (texto.length === 0) {
        tituloSeccion.innerText = "Tendencias de hoy";
        cargarTendencias();
    }
});


async function verDetalle(id) {
    const resp = await fetch(`${URL_BASE}/movie/${id}?api_key=${API_KEY}&language=es-MX`);
    const peli = await resp.json();

    document.getElementById('mTitulo').innerText = peli.title;
    document.getElementById('mImagen').src = URL_IMG + peli.poster_path;
    document.getElementById('mSinopsis').innerText = peli.overview || "No hay descripción disponible.";
    document.getElementById('mVotos').innerText = peli.vote_average;

    const miModal = new bootstrap.Modal(document.getElementById('modalDetalle'));
    miModal.show();
}

function cargarTendencias() {
    pedirDatos(`${URL_BASE}/discover/movie?api_key=${API_KEY}&language=es-MX&sort_by=popularity.desc`);
}

cargarTendencias();

function cargarEstrenos() {
    const urlEstrenos = `${URL_BASE}/discover/movie?api_key=${API_KEY}&language=es-MX&primary_release_year=2024&sort_by=primary_release_date.desc`;
    tituloSeccion.innerText = "Estrenos Recientes";
    pedirDatos(urlEstrenos);
}


function mostrarFavoritos() {
    tituloSeccion.innerText = "Mis Películas Favoritas";
    contenedor.innerHTML = `
        <div class="alert alert-info w-100 text-center">
            Aún no tienes películas guardadas. ¡Haz clic en una para ver detalles!
        </div>`;
}


const formulario = document.getElementById('formContacto');
if(formulario) {
    formulario.addEventListener('submit', (e) => {
        e.preventDefault(); 
        const nombreInput = document.getElementById('nombre');
        const nombre = nombreInput ? nombreInput.value : "Usuario";
        
        alert(`¡Gracias ${nombre}! Hemos recibido tu mensaje correctamente.`);
        formulario.reset(); 
    });
}

