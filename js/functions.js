
//____________________________Creacion de tarjetas para cada show________________________________
const renderShows = (shows) => {
    container.innerHTML = ''; // Limpiar contenedor

    shows.forEach(show => {
        // Crear el elemento de la tarjeta
        const card = document.createElement('div');
        card.classList.add('show-card');

        // Estructura interna de la tarjeta
        card.innerHTML = `
            <img src="${show.image.medium}" alt="${show.name}">
            <div class="info">
                <h3>${show.name}</h3>
                <p>Género: ${show.genres.join(', ')}</p>
                <p>Rating: ⭐ ${show.rating.average}</p>
            </div>
        `;

          // --- NUEVO: Evento para abrir el modal ---
        card.addEventListener('click', () => openModal(show));
        
        container.appendChild(card);
    });
}
//_______________________________________________________________________________________________


//__________________________Función para obtener los shows______________________________________

const container = document.getElementById('shows-container');

const getShows = async () => {
    try {
        // Petición GET con Axios
        const response = await axios.get('https://api.tvmaze.com/shows');
        const shows = response.data;
        //console.log(shows);//Muestra en consola los datos obtenidos
        // Llamamos a la función para mostrar los datos
        renderShows(shows);//Llama a la funcion renderShows que creo las cartas pasando los datos obtenidos
    } catch (error) {
        console.error("Hubo un error al obtener los shows:", error);
        container.innerHTML = '<p>Error al cargar los datos. Inténtalo más tarde.</p>';
    }
}

// Ejecutar la función al cargar la página
getShows();
//_______________________________________________________________________________________________


//_____________________Funcion buscar show_____________________________________________________
const searchShow = async () => {
    const showName = document.getElementById("showSearch").value.toLowerCase();
    if (showName) {
        try {//Inicia un bloque try para manejar errores
            const response = await axios.get(`https://api.tvmaze.com/search/shows?q=${showName}`);
            const showGrid = document.getElementById("shows-container");
            showGrid.innerHTML = "";
            const showCard = renderShows(response.data.map(item => item.show));
            showGrid.appendChild(showCard);
        } catch (error) {
            console.error("Error al buscar", error);//Imprime un mensaje de error en la consola
        }

    }
};
document.getElementById("searchButton").addEventListener("click", searchShow);
document.getElementById("showSearch").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {//Verifica si la tecla presionada es "Enter"
        searchShow();//Llama a la funcion searchShow
    }
});
//______________________________________________________________________________________

//_____________________Funcion recargar shows al dar click en inicio________________________

const menuInicio = document.getElementById("inicio"); 

menuInicio.addEventListener("click", ()=>{ //cuando se de click en menuInicio
getShows(); //llama a la funcion getShows para recargar los shows
})
//_______________________________________________________________________________________








// _____________________Función para filtrar películas por género______________________________________


const showMoviesByGenre = async (genre) => {
    const container = document.getElementById('shows-container');
    try {
        // Petición GET con Axios
        const response = await axios.get('https://api.tvmaze.com/shows');
        const shows = response.data;
        //console.log(shows);//Muestra en consola los datos obtenidos
          // 2. Filtrar las películas por el género seleccionado

        const filteredMovies = shows.filter(movie => 
            movie.genres.includes(genre)
        );
        

        renderShows(filteredMovies);
    } catch (error) {
        console.error("Hubo un error al obtener los shows:", error);
        container.innerHTML = "No se pudieron cargar las películas.";
    }
}

// 3. Configurar los listeners de clic
document.querySelectorAll('#genre').forEach(button => {
    button.addEventListener('click', () => {
        const selectedGenre = button.getAttribute('data-genre');//
        showMoviesByGenre(selectedGenre);
    });
});

//_____________________________________________________________________________________________________

//_____________________Función para el modal que muestra la informacion de las peliculas_____________________________________

const modal = document.getElementById("movieModal");
const modalDetails = document.getElementById("modal-details");
const closeBtn = document.querySelector(".close-button");

// Función para abrir y llenar el modal
const openModal = (showw) => {
    modalDetails.innerHTML = `
        <h2>${showw.name}</h2>
        <div >
            <img class="modal-image" src="${showw.image ? showw.image.medium : ''}" alt="${showw.name}">
            <div>
                <p><strong>Lenguaje:</strong> ${showw.language}</p>
                <p><strong>Resumen:</strong> ${showw.summary || 'Sin descripción disponible.'}</p>
                <p><strong>Estreno:</strong> ${showw.premiered || 'Desconocido'}</p>
                <a href="${showw.url}" target="_blank">Ver más en TVMaze</a>
            </div>
        </div>
    `;
    modal.style.display = "block";
}

// Cerrar el modal al dar clic en la X
closeBtn.onclick = () => modal.style.display = "none";

// Cerrar el modal al dar clic fuera del recuadro blanco
window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
//_____________________________________________________________________________________________________