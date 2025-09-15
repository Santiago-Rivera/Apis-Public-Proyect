# 🎭 Generador de Chistes - Proyecto de APIs Públicas

Una aplicación web construida con **Express.js** y **Node.js** que integra la **JokeAPI** para proporcionar chistes de diferentes categorías de manera interactiva y amigable para el usuario.

## 📋 Descripción del Proyecto

Este proyecto demuestra la integración de APIs públicas en aplicaciones web, utilizando tecnologías modernas de desarrollo backend y frontend. La aplicación permite a los usuarios obtener chistes aleatorios o de categorías específicas **en español**, presentándolos en una interfaz atractiva y responsiva.

## 🎯 Objetivos Cumplidos

- ✅ **Integración de API Pública**: Implementación exitosa de JokeAPI
- ✅ **Express/Node.js**: Servidor backend robusto y escalable
- ✅ **Cliente HTTP Axios**: Manejo eficiente de peticiones HTTP
- ✅ **Manipulación de Datos**: Procesamiento y presentación de datos de la API
- ✅ **Motor de Plantillas EJS**: Renderizado dinámico de contenido
- ✅ **Manejo de Errores**: Sistema completo de gestión de errores
- ✅ **Interfaz Responsiva**: Diseño adaptativo para todos los dispositivos

## 🚀 Características

### 🔧 Funcionalidades Principales

- **Chistes Aleatorios**: Obtén chistes de cualquier categoría disponible **en español**
- **Chistes por Categoría**: Filtra chistes por temas específicos:
  - 💻 Programación (disponible en español)
  - 🌟 Todas las categorías (múltiples idiomas)
- **Interfaz Interactiva**: Formularios y botones de acción rápida
- **Manejo de Errores**: Mensajes informativos para usuarios
- **Diseño Responsivo**: Optimizado para móviles y escritorio

### 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js + Express.js
- **Cliente HTTP**: Axios
- **Motor de Plantillas**: EJS
- **Estilos**: CSS3 con variables personalizadas
- **API Externa**: [JokeAPI v2](https://v2.jokeapi.dev/)
- **Iconos**: Font Awesome 6

## 📁 Estructura del Proyecto

Apis-Public-Proyect/
├── 📄 index.js                 # Servidor principal Express
├── 📦 package.json             # Configuración de dependencias
├── 📘 README.md               # Documentación del proyecto
├── 📁 public/                 # Archivos estáticos
│   └── 📁 css/
│       └── 🎨 style.css       # Estilos principales
├── 📁 views/                  # Plantillas EJS
│   ├── 🏠 index.ejs           # Página principal
│   ├── ❌ 404.ejs             # Página de error 404
│   └── 💥 error.ejs           # Página de error 500
└── 📁 routes/                 # Rutas del servidor (para futura expansión)

## 🔧 Instalación y Configuración

### Prerrequisitos

- **Node.js** (versión 14 o superior)
- **npm** (incluido con Node.js)
- Conexión a Internet (para acceder a la API)

### Pasos de Instalación

1. **Clonar/Descargar el proyecto**:

   cd Apis-Public-Proyect

2. **Instalar dependencias**:

```bash
   npm install
```

3.**Verificar la instalación**:

## Verificar que se instalaron las dependencias principales

```bash
   npm list express axios ejs
```

## 🚀 Ejecución del Proyecto

### Modo Desarrollo (Recomendado)

```bash
npm run dev
```

> Utiliza **nodemon** para reiniciar automáticamente el servidor cuando se detecten cambios

### Modo Producción

```bash
npm start
```

### Verificación

Una vez iniciado el servidor, deberías ver:

🚀 Servidor ejecutándose en <http://localhost:3000>
📚 API utilizada: [JokeAPI](https://v2.jokeapi.dev/)

Abre tu navegador y navega a: **<http://localhost:3000>**

## 🌐 Endpoints de la API

### Rutas Principales

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | Página principal |
| `GET` | `/joke/random` | Obtener chiste aleatorio |
| `GET` | `/joke/category/:category` | Obtener chiste por categoría |
| `POST` | `/joke` | Procesar formulario de selección |

### Categorías Disponibles

- `Programming` - Chistes de programación (disponible en español)
- `Any` - Todas las categorías (múltiples idiomas, incluye español e inglés)

### Ejemplos de Uso

```bash
# Obtener chiste aleatorio
curl http://localhost:3000/joke/random

# Obtener chiste de programación
curl http://localhost:3000/joke/category/Programming
```

## 🛡️ Manejo de Errores

### Tipos de Error Implementados

1. **Errores de API**:
   - Timeout de conexión
   - API no disponible
   - Respuesta inválida

2. **Errores de Usuario**:
   - Categoría no válida
   - Parámetros incorrectos

3. **Errores del Servidor**:
   - Error 404 - Página no encontrada
   - Error 500 - Error interno del servidor

### Características del Sistema de Errores

- **Logging de Errores**: Todos los errores se registran en la consola
- **Mensajes Amigables**: Los usuarios reciben mensajes comprensibles
- **Páginas de Error Personalizadas**: Diseño consistente con la aplicación
- **Recuperación Automática**: Opciones para reintentar operaciones

## 🎨 Características de Diseño

### Diseño Responsivo

- **Desktop**: Diseño completo con sidebar y múltiples columnas
- **Tablet**: Diseño adaptado con navegación simplificada
- **Mobile**: Interfaz optimizada para pantallas pequeñas

### Efectos Visuales

- **Animaciones CSS**: Transiciones suaves y efectos hover
- **Estados de Carga**: Indicadores visuales durante peticiones
- **Gradientes**: Fondos atractivos con degradados
- **Iconografía**: Iconos de Font Awesome para mejor UX

### Variables CSS Personalizadas

```css
:root {
    --primary-color: #4CAF50;
    --secondary-color: #2196F3;
    --accent-color: #FF9800;
    /* ... más variables */
}
```

## 🔍 API Externa Utilizada

### JokeAPI v2

- **URL Base**: `https://v2.jokeapi.dev/joke`
- **Método**: GET
- **Parámetros**:
  - `category`: Categoría del chiste
  - `lang=es`: Idioma español
  - `safe-mode`: Filtro de contenido seguro
- **Tipo de Respuesta**: JSON
- **CORS**: Habilitado ✅
- **Autenticación**: No requerida ✅

### Ejemplo de Respuesta

```json
{
  "error": false,
  "category": "Programming",
  "type": "twopart",
  "setup": "¿Qué es un terapeuta?",
  "delivery": "1024 Gigapeutas",
  "id": 1,
  "lang": "es",
  "safe": true
}
```

## 🧪 Testing y Desarrollo

### Scripts Disponibles

```json
{
  "start": "node index.js",           // Producción
  "dev": "nodemon index.js",          // Desarrollo
  "test": "echo \"No tests specified\""  // Para futuros tests
}
```

### Herramientas de Desarrollo

- **Nodemon**: Reinicio automático del servidor
- **Console Logging**: Debug detallado en consola
- **Error Boundaries**: Captura de errores no manejados

## 📚 Documentación del Código

### Estructura de Comentarios

Cada archivo incluye:

- **Descripción del propósito**
- **Explicación de dependencias**
- **Documentación de funciones**
- **Manejo de errores específicos**
- **Ejemplos de uso**

### Ejemplo de Comentario

```javascript
/**
 * Ruta para obtener un chiste por categoría específica
 * 
 * @param {string} category - Categoría del chiste solicitado
 * @returns {Object} Renderiza la página con el chiste o error
 * 
 * Manejo de errores:
 * - Categoría inválida: Mensaje de error con categorías válidas
 * - API no disponible: Mensaje de error genérico
 * - Timeout: Reintento automático o mensaje de error
 */
```

## 🔮 Futuras Mejoras

### Funcionalidades Planificadas

- [ ] **Sistema de Favoritos**: Guardar chistes preferidos
- [ ] **Compartir en Redes Sociales**: Botones de compartir
- [ ] **Búsqueda por Palabras Clave**: Filtros avanzados
- [ ] **API de Múltiples Fuentes**: Integrar más APIs de chistes
- [ ] **Sistema de Calificación**: Votación de chistes
- [ ] **Modo Oscuro**: Toggle de tema claro/oscuro

### Mejoras Técnicas

- [ ] **Testing Unitario**: Implementar Jest/Mocha
- [ ] **CI/CD Pipeline**: Automatización de deploy
- [ ] **Caché de API**: Redis para mejor performance
- [ ] **Rate Limiting**: Prevenir abuso de la API
- [ ] **Logs Estructurados**: Winston para logging avanzado

## 🤝 Contribuciones

### Guías para Contribuir

1. **Fork** el repositorio
2. **Crear** una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. **Push** a la rama (`git push origin feature/AmazingFeature`)
5. **Abrir** un Pull Request

### Estándares de Código

- **ESLint**: Seguir las reglas de linting configuradas
- **Comentarios**: Documentar funciones complejas
- **Commits**: Mensajes descriptivos y concisos
- **Testing**: Incluir pruebas para nuevas funcionalidades

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 👨‍💻 Autor

### Santiago Rivera

- GitHub: [@Santiago-Rivera](https://github.com/Santiago-Rivera)
- Proyecto: Generador de Chistes con APIs Públicas

## 🙏 Agradecimientos

- **JokeAPI**: Por proporcionar una API gratuita y bien documentada
- **Express.js Community**: Por el excelente framework
- **Font Awesome**: Por los iconos utilizados
- **Node.js Team**: Por la plataforma de desarrollo

---

### 📞 Soporte

Si encuentras algún problema o tienes preguntas:

1. **Revisa** la documentación completa
2. **Verifica** que todas las dependencias estén instaladas
3. **Consulta** los logs de error en la consola
4. **Abre** un issue en el repositorio

### 🔄 Actualización

Para mantener el proyecto actualizado:

```bash
# Verificar actualizaciones disponibles
npm outdated

# Actualizar dependencias
npm update

# Verificar vulnerabilidades
npm audit
```

¡Disfruta generando chistes con tu nueva aplicación! 🎉
