// Importar las dependencias necesarias
const express = require('express');
const axios = require('axios');
const path = require('path');

// Crear una instancia de la aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// Configurar EJS como motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Configurar middleware para servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Middleware para parsear datos de formularios
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// URL base de la JokeAPI
const JOKE_API_BASE_URL = 'https://v2.jokeapi.dev/joke';

// Configuración de idioma: 'es' para español
// La JokeAPI soporta múltiples idiomas: en, es, de, fr, etc.

// Ruta principal - mostrar página de inicio
app.get('/', (req, res) => {
    try {
        res.render('index', { 
            title: 'Generador de Chistes',
            joke: null,
            error: null 
        });
    } catch (error) {
        console.error('Error al renderizar la página principal:', error);
        res.status(500).send('Error interno del servidor');
    }
});

// Ruta para obtener un chiste aleatorio
app.get('/joke/random', async (req, res) => {
    try {
        // Realizar petición a la JokeAPI para obtener un chiste aleatorio en español
        const response = await axios.get(`${JOKE_API_BASE_URL}/Any?lang=es&safe-mode`);
        const jokeData = response.data;

        res.render('index', { 
            title: 'Generador de Chistes',
            joke: jokeData,
            error: null 
        });
    } catch (error) {
        console.error('Error al obtener chiste aleatorio:', error.message);
        res.render('index', { 
            title: 'Generador de Chistes',
            joke: null,
            error: 'No se pudo obtener un chiste en este momento. Por favor, intenta de nuevo.' 
        });
    }
});

// Ruta para obtener un chiste por categoría
app.get('/joke/category/:category', async (req, res) => {
    try {
        const category = req.params.category;
        
        // Validar que la categoría sea válida
        const validCategories = ['Programming', 'Any'];
        const spanishOnlyCategories = ['Programming'];
        
        if (!validCategories.includes(category)) {
            return res.render('index', { 
                title: 'Generador de Chistes',
                joke: null,
                error: 'Categoría no válida. Categorías disponibles: Programming (en español), Any (múltiples idiomas)' 
            });
        }

        // Realizar petición a la JokeAPI para obtener un chiste de la categoría específica
        // Solo usar filtro de español para categorías que lo soportan
        const useSpanishFilter = spanishOnlyCategories.includes(category);
        const apiUrl = useSpanishFilter 
            ? `${JOKE_API_BASE_URL}/${category}?lang=es&safe-mode`
            : `${JOKE_API_BASE_URL}/${category}?safe-mode`;
            
        const response = await axios.get(apiUrl);
        const jokeData = response.data;

        res.render('index', { 
            title: 'Generador de Chistes',
            joke: jokeData,
            error: null 
        });
    } catch (error) {
        console.error('Error al obtener chiste por categoría:', error.message);
        res.render('index', { 
            title: 'Generador de Chistes',
            joke: null,
            error: 'No se pudo obtener un chiste de esa categoría. Por favor, intenta de nuevo.' 
        });
    }
});

// Ruta POST para manejar formularios
app.post('/joke', async (req, res) => {
    try {
        const { category } = req.body;
        
        if (category === 'random') {
            // Redirigir a la ruta de chiste aleatorio
            return res.redirect('/joke/random');
        } else {
            // Redirigir a la ruta de categoría específica
            return res.redirect(`/joke/category/${category}`);
        }
    } catch (error) {
        console.error('Error al procesar formulario:', error.message);
        res.render('index', { 
            title: 'Generador de Chistes',
            joke: null,
            error: 'Error al procesar la solicitud. Por favor, intenta de nuevo.' 
        });
    }
});

// Middleware para manejar rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).render('404', { 
        title: 'Página No Encontrada',
        message: 'La página que buscas no existe.' 
    });
});

// Middleware global para manejo de errores
app.use((error, req, res, next) => {
    console.error('Error no manejado:', error.stack);
    res.status(500).render('error', { 
        title: 'Error del Servidor',
        message: 'Algo salió mal. Por favor, intenta de nuevo más tarde.' 
    });
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`📚 API utilizada: JokeAPI (https://v2.jokeapi.dev/)`);
});

// Exportar la aplicación para testing (opcional)
module.exports = app;