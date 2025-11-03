const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");

searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query === "") return;

    resultsDiv.innerHTML = "<p>Buscando...</p>";

    fetch(`http://localhost:3000/search?q=${encodeURIComponent(query)}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error en la respuesta del servidor');
            }
            return response.json();
        })
        .then(data => {
            console.log('Datos recibidos:', data);
            resultsDiv.innerHTML = "";
            
            // Verificar si hay datos
            if (!data.data || data.data.length === 0) {
                resultsDiv.innerHTML = "<p>No se encontraron resultados.</p>";
                return;
            }
            
            data.data.slice(0, 12).forEach(track => {
                const trackDiv = document.createElement("div");
                trackDiv.classList.add("track");
                trackDiv.innerHTML = `
          <h3>${track.title}</h3>
          <p>${track.artist.name}</p>
          <img src="${track.album.cover_medium}" alt="${track.title}">
          <audio controls src="${track.preview}"></audio>
        `;
                resultsDiv.appendChild(trackDiv);
            });
        })
        .catch(error => {
            console.error('Error completo:', error);
            resultsDiv.innerHTML = "<p>Error: Asegúrate de que el servidor esté corriendo en http://localhost:3000</p>";
        });
});

const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        tabButtons.forEach(btn => btn.classList.remove('active'));
        
        tabPanels.forEach(panel => panel.classList.remove('active'));
        
        button.classList.add('active');
    
        const targetPanel = document.getElementById(targetTab);
        targetPanel.classList.add('active');
        if (targetTab === 'top-tracks') {
            loadTopTracks();
        } else if (targetTab === 'top-artists') {
            loadTopArtists();
        }
    });
});


function loadTopTracks() {
    const resultsDiv = document.getElementById("topTracksResults");
    resultsDiv.innerHTML = "<p>Cargando...</p>";

    fetch('http://localhost:3000/chart')
        .then(res => {
            if (!res.ok) {
                throw new Error('Error en la respuesta del servidor');
            }
            return res.json();
        })
        .then(data => {
            console.log('Datos recibidos:', data);
            resultsDiv.innerHTML = "";
            
            const tracks = data.tracks.data;
            
            if (!tracks || tracks.length === 0) {
                resultsDiv.innerHTML = "<p>No se encontraron resultados.</p>";
                return;
            }
            
            tracks.slice(0, 10).forEach(track => {
                const trackDiv = document.createElement("div");
                trackDiv.classList.add("track");
                trackDiv.innerHTML = `
                    <h3>${track.title}</h3>
                    <p>${track.artist.name}</p>
                    <img src="${track.album.cover_medium}" alt="${track.title}">
                    <audio controls src="${track.preview}"></audio>
                `;
                resultsDiv.appendChild(trackDiv);
            });
        })
        .catch(error => {
            console.error('Error completo:', error);
            resultsDiv.innerHTML = "<p>Error al cargar las canciones</p>";
        });
}

function loadTopArtists() {
    const resultsDiv = document.getElementById("topArtistsResults");
    resultsDiv.innerHTML = "<p>Cargando...</p>";

    fetch('http://localhost:3000/chart')
        .then (res => {
            if (!res.ok) {
                throw new Error('Error en la respuesta del servidor');
            }
            return res.json();
        })
        .then(data => {
            console.log('Datos recibidos:', data);
            resultsDiv.innerHTML = "";
            const artists = data.artists.data;
            
            if (!artists || artists.length === 0) {
                resultsDiv.innerHTML = "<p>No se encontraron resultados.</p>";
                return;
            }

            artists.slice(0, 10).forEach(artist => {
                const artistDiv = document.createElement("div");
                artistDiv.classList.add("artist");
                artistDiv.innerHTML = `
                    <img src="${artist.picture_big}" alt="${artist.name}">
                    <h3>${artist.name}</h3>
                `;
                resultsDiv.appendChild(artistDiv);
            });
        })
        .catch(error => {
            console.error('Error completo:', error);
            resultsDiv.innerHTML = "<p> Error al cargar los artistas</p>";
        });
}