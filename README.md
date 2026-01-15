# 🎯 Oddsy - MVP Demo para Inversionistas

Demo interactivo web móvil de la plataforma de predicciones deportivas Oddsy, diseñado para presentaciones a inversionistas.

## 📱 Características del Demo

### Interfaz Mobile-First
- Diseño responsive optimizado para dispositivos móviles
- Experiencia tipo app nativa con animaciones fluidas
- Tema oscuro profesional y moderno
- Notificaciones en tiempo real

### Funcionalidades Completas Mock

✅ **Pantalla de Inicio**
- Estadísticas del usuario (Puntos, Ranking, Aciertos)
- Partido destacado en vivo
- Lista de próximos partidos
- Estadísticas recientes
- Acceso rápido a funciones principales

✅ **Eventos**
- Lista de eventos disponibles (Mundial 2026, Eurocopa, Copa América)
- Estado de eventos (Activo/Finalizado)
- Participantes y cantidad de partidos
- Navegación al Event Hub

✅ **Event Hub**
- Vista detallada del evento
- Puntos acumulados del usuario
- Acceso a predicciones por partido
- Acceso a predicciones globales
- Link al ranking del evento

✅ **Predicciones por Partido**
- Navegación por fases (Grupos, Octavos, Cuartos, Semifinales, Final)
- Input de resultados por partido
- Equipos con banderas
- Horarios de partidos
- Sistema de guardado de predicciones

✅ **Predicciones Globales**
- Selección de campeón
- Selección de subcampeón
- Ingreso de máximo goleador
- Visualización de predicciones actuales
- Guardado de predicciones

✅ **Mis Predicciones**
- Historial de predicciones
- Filtros (Todas, Pendientes, Acertadas)
- Indicadores visuales de estado (Correcto, Incorrecto, Pendiente)
- Puntos obtenidos por predicción

✅ **Grupos**
- Lista de grupos del usuario
- Botón para crear nuevo grupo
- Estadísticas de cada grupo (miembros, ranking)
- Badges de rol (Admin, Líder)
- Navegación a detalles del grupo

✅ **Detalles de Grupo**
- Información completa del grupo
- Miembros y apuesta
- Reglas del grupo
- Ranking interno del grupo
- Botón para invitar miembros
- Código de invitación

✅ **Crear Grupo**
- Formulario completo
- Nombre del grupo
- Descripción opcional
- Selección de evento
- Apuesta amistosa opcional
- Reglas personalizadas

✅ **Ranking**
- Ranking global de usuarios
- Posiciones destacadas (Oro, Plata, Bronce)
- Usuario actual resaltado
- Filtros (Global, Amigos, Grupos)
- Puntos y estadísticas

✅ **Notificaciones**
- Centro de notificaciones completo
- Tipos: Predicciones, Grupos, Ranking, Partidos
- Indicador de no leídas
- Badge en menú con contador
- Timestamp de cada notificación

✅ **Perfil**
- Información del usuario
- Estadísticas detalladas (4 métricas principales)
- Sistema de logros y badges
- Botón editar perfil

✅ **Configuración**
- Información de cuenta (email)
- Cambio de contraseña
- Notificaciones Push (toggle)
- Notificaciones Email (toggle)
- Preferencias de idioma
- Selección de tema
- Botón cerrar sesión

### Interactividad
- Splash screen animado con logo
- Menú lateral deslizable con navegación completa
- Navegación inferior con 5 tabs principales
- Modal para hacer predicciones individuales
- Notificaciones toast informativas
- Sistema de navegación entre vistas
- Botones de acción funcionales
- Formularios interactivos
- Toggles y switches funcionales
- Animaciones y transiciones suaves
- Actualizaciones simuladas en tiempo real
- Sistema de fases para predicciones de partidos
- Contador de notificaciones no leídas
- Vistas de detalle para grupos y eventos

### Vistas Completas (13 pantallas)
1. **Home** - Dashboard principal con stats y partido en vivo
2. **Events** - Lista de eventos disponibles
3. **Event Hub** - Centro del evento con acciones
4. **Match Predictions** - Predicciones por partido con fases
5. **Global Predictions** - Campeón, subcampeón, goleador
6. **Predictions** - Historial completo de predicciones
7. **Groups** - Lista de todos los grupos
8. **Group Detail** - Detalles y ranking del grupo
9. **Create Group** - Formulario para crear grupo
10. **Ranking** - Clasificación global de usuarios
11. **Notifications** - Centro de notificaciones
12. **Profile** - Perfil completo con logros
13. **Settings** - Configuración de la app

**Total: 13 vistas completas y funcionales**

## 🚀 Cómo Usar

### Opción 1: Abrir Directamente
Simplemente abre el archivo `index.html` en cualquier navegador moderno.

### Opción 2: Servidor Local (Recomendado)
```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx serve

# Con PHP
php -S localhost:8000
```

Luego abre: `http://localhost:8000`

### Opción 3: Live Server (VS Code)
1. Instala la extensión "Live Server" en VS Code
2. Click derecho en `index.html`
3. Selecciona "Open with Live Server"

## 📱 Mejor Experiencia

Para la mejor experiencia de presentación:

1. **Chrome DevTools**: F12 → Toggle Device Toolbar (Ctrl+Shift+M)
2. Selecciona un dispositivo móvil (iPhone 12/13/14, Pixel 5)
3. Modo vertical para navegación completa
4. Activa el modo táctil si presentas en pantalla táctil

## 🎨 Paleta de Colores

- **Primary**: `#6366f1` (Índigo)
- **Background**: `#0f172a` (Azul Oscuro)
- **Surface**: `#1e293b` (Slate)
- **Success**: `#10b981` (Verde)
- **Error**: `#ef4444` (Rojo)
- **Warning**: `#f59e0b` (Amarillo)

## 📊 Datos Mock

Todos los datos son simulados para fines de demostración:
- **3 Eventos**: Copa Mundial 2026, Eurocopa 2024, Copa América 2024
- **Partidos por Fases**: Grupos, Octavos, Cuartos, Semifinales, Final
- **89 predicciones totales** del usuario
- **4 grupos** de predicción con miembros y reglas
- **Ranking global** con 8+ usuarios ficticios
- **5 notificaciones** de diferentes tipos
- **Estadísticas dinámicas** y puntos generados
- **Sistema de puntuación** por predicción
- **Equipos con banderas** de selecciones reales
- **Predicciones globales**: Campeón, Subcampeón, Goleador

## ✨ Características Técnicas

### HTML5
- Estructura semántica
- Meta tags para mobile
- Accesibilidad básica

### CSS3
- Variables CSS para temas
- Flexbox y Grid Layout
- Animaciones y transiciones
- Media queries responsive

### JavaScript Vanilla
- Sin dependencias externas
- Manipulación del DOM eficiente
- Event listeners optimizados
- Datos mock estructurados
- Simulación de tiempo real

## 🎯 Puntos Clave para Presentación

1. **UX/UI Moderna**: Interfaz limpia, profesional y mobile-first
2. **Funcionalidad Completa**: 13 pantallas totalmente interactivas
3. **Engagement Alto**: Sistema de puntos, rankings y logros gamificados
4. **Social & Competitivo**: Grupos privados con apuestas amistosas
5. **Eventos Múltiples**: Soporte para múltiples torneos deportivos
6. **Real-Time**: Actualizaciones en vivo de partidos y notificaciones
7. **Predicciones Avanzadas**: Por partido individual y globales
8. **Escalable**: Arquitectura preparada para backend completo
9. **Mobile Native Feel**: Experiencia indistinguible de app nativa
10. **Data-Driven**: Estadísticas detalladas y métricas de rendimiento

## 📝 Notas

- **No requiere conexión a internet**: Todo es local
- **No hay backend**: Datos completamente mock
- **No se guarda información**: Todo se reinicia al recargar
- **Solo visual**: Funcionalidades simuladas para demo

## 🔧 Personalización Rápida

Para personalizar el demo:

1. **Cambiar colores**: Edita las variables CSS en `styles.css`
2. **Modificar datos**: Edita el objeto `mockData` en `script.js`
3. **Agregar partidos**: Añade elementos al array `upcomingMatches`
4. **Cambiar logo**: Reemplaza el emoji ⚽ en el splash screen

## 📞 Soporte

Este es un demo MVP diseñado específicamente para presentaciones a inversionistas. 
Para la versión completa funcional, ver las carpetas `apps/admin-web` y `apps/mobile` en el monorepo.

---

**Versión**: 1.0.0  
**Fecha**: Enero 2026  
**Propósito**: Demo para inversionistas  
**Stack**: HTML5 + CSS3 + JavaScript Vanilla
