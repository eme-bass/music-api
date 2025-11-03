# 🎵 Music API - Buscador de Música con Deezer

Una aplicación web para buscar canciones, ver las más escuchadas y descubrir artistas populares usando la API de Deezer.

## ✨ Características

- 🔍 **Búsqueda de canciones**: Busca cualquier canción o artista
- 🔥 **Top Canciones**: Visualiza las canciones más escuchadas del momento
- ⭐ **Top Artistas**: Descubre los artistas más populares
- 🎨 **Modo Oscuro**: Diseño elegante con tema oscuro
- 📱 **Responsive**: Funciona en todos los dispositivos
- 🎧 **Preview de audio**: Escucha una vista previa de 30 segundos de cada canción

## 🛠️ Tecnologías utilizadas

- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Backend**: Node.js, Express
- **API**: Deezer API
- **Librerías**: 
  - `express` - Framework web
  - `cors` - Manejo de CORS
  - `https` - Peticiones HTTP

## 📋 Requisitos previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 14 o superior)
- npm (viene incluido con Node.js)
- Un navegador web moderno

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/eme-bass/music-api.git
cd music-api
```

### 2. Instalar dependencias del servidor

```bash
cd server
npm install
```

## ▶️ Cómo usar

### 1. Iniciar el servidor

Desde la carpeta `server`, ejecuta:

```bash
npm start
```

Deberías ver el mensaje:
```
Servidor escuchando en http://localhost:3000
```

### 2. Abrir la aplicación

Abre el archivo `index.html` en tu navegador favorito. Puedes hacerlo de varias formas:

- **Opción 1**: Hacer doble clic en `index.html`
- **Opción 2**: Arrastrar el archivo al navegador
- **Opción 3**: Usar Live Server en VS Code (recomendado para desarrollo)

### 3. ¡Listo! 🎉

Ahora puedes:
- Buscar tus canciones favoritas
- Explorar las canciones más populares
- Descubrir nuevos artistas

## 📁 Estructura del proyecto

```
music-api/
├── index.html              # Página principal
├── src/
│   ├── app.js             # Lógica de la aplicación
│   └── styles.css         # Estilos CSS
├── server/
│   ├── server.js          # Servidor Express
│   ├── package.json       # Dependencias del servidor
│   └── node_modules/      # Módulos de Node.js
└── README.md             # Este archivo
```

## 🔧 API Endpoints

El servidor proporciona los siguientes endpoints:

### Buscar canciones
```
GET http://localhost:3000/search?q=nombre_cancion
```

**Ejemplo:**
```javascript
fetch('http://localhost:3000/search?q=Coldplay')
```

### Obtener charts (tops)
```
GET http://localhost:3000/chart
```

**Respuesta incluye:**
- Top canciones
- Top artistas
- Top álbumes
- Top playlists
- Top podcasts

## 🎨 Personalización

### Cambiar el tema

Los colores principales están definidos en `src/styles.css`:

```css
body {
    background-color: #1a1a1a;  /* Fondo principal */
    color: #e0e0e0;             /* Color del texto */
}

.tab-btn.active {
    background-color: #0d6efd;  /* Color de botones activos */
}
```

### Cambiar cantidad de resultados

En `src/app.js`, modifica el número en `.slice()`:

```javascript
// Mostrar 10 canciones
tracks.slice(0, 10).forEach(track => { ... });

// Mostrar 20 canciones
tracks.slice(0, 20).forEach(track => { ... });
```

## 🐛 Solución de problemas

### El servidor no inicia

**Problema**: Error al ejecutar `npm start`

**Solución**:
1. Asegúrate de estar en la carpeta `server`
2. Ejecuta `npm install` nuevamente
3. Verifica que Node.js esté instalado: `node --version`

### No se muestran resultados

**Problema**: La página carga pero no muestra canciones

**Solución**:
1. Verifica que el servidor esté corriendo en `http://localhost:3000`
2. Abre la consola del navegador (F12) para ver errores
3. Asegúrate de que no haya un firewall bloqueando el puerto 3000

### Error de CORS

**Problema**: Error de CORS en la consola del navegador

**Solución**:
- El servidor debe estar corriendo (tiene `cors()` habilitado)
- Verifica que estés usando `http://localhost:3000` y no otro puerto

## 📝 Notas

- Los previews de audio tienen una duración de 30 segundos (limitación de la API de Deezer)
- La API de Deezer es gratuita y no requiere autenticación para búsquedas básicas
- Este proyecto es solo para fines educativos

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si quieres mejorar el proyecto:

1. Haz un Fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 👤 Autor

**eme-bass**
- GitHub: [@eme-bass](https://github.com/eme-bass)

## 🙏 Agradecimientos

- [Deezer API](https://developers.deezer.com/api) por proporcionar la API gratuita