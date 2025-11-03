const express = require("express");
const cors = require("cors");
const https = require("https");

const app = express(); // Crear una aplicación Express
app.use(cors()); // Habilitar CORS para todas las rutas

// Endpoint para buscar canciones
app.get("/search", async (req, res) => {
    const query = req.query.q; // Obtener el parámetro de búsqueda 'q' de la URL ejemplo: /search?q=Bad%20Bunny
    
    if (!query) {
        return res.status(400).json({ error: "Falta el parámetro de búsqueda 'q'" });
    }
    
    // encodeURIComponent(query) convierte el texto para que sea seguro en URLs
    // Ejemplo: "Bad Bunny" → "Bad%20Bunny" 
    const url = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&output=json`;
    
    // Hacer la petición HTTPS GET a la API de Deezer
    https.get(url, (response) => {
        let data = '';
        
        // Escucha cuando llegan "pedazos" de datos.
        // chunk: Un pedazo de la respuesta (los datos pueden venir en varias partes).
        response.on('data', (chunk) => {
            data += chunk; // Acumula los pedazos de datos en la variable 'data'
        });
        
        // Cuando ya no hay más datos por recibir
        response.on('end', () => {
            try {
                const jsonData = JSON.parse(data); // Parsea la cadena JSON a un objeto JavaScript
                res.json(jsonData); // Envía la respuesta JSON al cliente
            } catch (error) {
                console.error("Error al parsear JSON:", error);
                res.status(500).json({ error: "Error al procesar datos de Deezer" });
            }
        });
        // Manejo de errores en la petición HTTPS o de conexión
    }).on('error', (error) => {
        console.error("Error en la petición:", error);
        res.status(500).json({ error: "Error al obtener datos de Deezer" });
    });
});

// Endpoint para obtener el chart (top canciones, artistas, etc.)
app.get("/chart", async (req, res) => {
    const url = `https://api.deezer.com/chart`;
    
    https.get(url, (response) => {
        let data = '';
        
        response.on('data', (chunk) => {
            data += chunk;
        });
        
        response.on('end', () => {
            try {
                const jsonData = JSON.parse(data);
                res.json(jsonData);
            } catch (error) {
                console.error("Error al parsear JSON:", error);
                res.status(500).json({ error: "Error al procesar datos de Deezer" });
            }
        });
    }).on('error', (error) => {
        console.error("Error en la petición:", error);
        res.status(500).json({ error: "Error al obtener datos de Deezer" });
    });
});

// Iniciar el servidor en el puerto 3000
app.listen(3000, () => console.log("Servidor escuchando en http://localhost:3000"));