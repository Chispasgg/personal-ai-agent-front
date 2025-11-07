# PGG AI Conversational Agent - Frontend

Frontend completo en React + TypeScript para un sistema de chat inteligente con áreas de Usuario y Administración.

## 🚀 Características

- **Área de Usuario (/chat)**
  - Chat conversacional con historial persistente
  - Selector de idioma (Español, Inglés, Euskera)
  - Control opcional de respuesta con audio (activar/desactivar)
  - Reproducción de audio integrada en mensajes del asistente
  - Validación de session_id (mínimo 3 caracteres)
  - Persistencia automática en localStorage (incluye audio)
  - Interfaz responsive y moderna

- **Área de Admin (/admin)**
  - Autenticación con API key (no persistida)
  - Trigger de ingesta de knowledge base
  - Lookup de sesiones por ID
  - Indicador de salud del servicio
  - Visualizador JSON formateado

## 📋 Requisitos Previos

- Node.js 18+ ([instalar con nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- npm o pnpm

## 🛠️ Instalación

```bash
# Clonar el repositorio
git clone <YOUR_GIT_URL>

# Navegar al directorio
cd <YOUR_PROJECT_NAME>

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El servidor estará disponible en `http://localhost:8080`

## ⚙️ Configuración

### API Configuration (`src/config/apiConfig.json`)

```json
{
  "baseURL": "http://localhost:8000",
  "timeoutMs": 20000
}
```

Actualiza `baseURL` con la URL de tu API backend.

### Languages (`src/config/languages.json`)

```json
{
  "Español": "es",
  "Inglés": "en",
  "Euskera": "eus"
}
```

Puedes agregar o modificar idiomas según sea necesario.

## 📁 Estructura del Proyecto

```
src/
├── api/              # Cliente HTTP y tipos
│   ├── client.ts     # Axios instance con interceptores
│   ├── chat.ts       # Funciones de API
│   └── types.ts      # Tipos TypeScript de la API
├── components/       # Componentes React
│   ├── Admin/        # Componentes del área admin
│   ├── AudioToggle.tsx
│   ├── ChatBox.tsx
│   ├── MessageBubble.tsx
│   ├── SessionIdInput.tsx
│   └── LanguageSelector.tsx
├── config/           # Archivos de configuración JSON
│   ├── apiConfig.json
│   └── languages.json
├── hooks/            # Custom React hooks
│   ├── use-audio-player.ts  # Hook para reproducción de audio
│   ├── use-mobile.tsx
│   └── use-toast.ts
├── lib/              # Utilidades
│   ├── storage.ts    # Helpers localStorage
│   └── validators.ts # Schemas Zod
├── routes/           # Páginas principales
│   ├── ChatPage.tsx
│   └── AdminPage.tsx
└── App.tsx           # Componente principal con layout
```

## 🎨 Stack Tecnológico

- **React 18** - Framework UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool
- **TailwindCSS** - Estilos
- **Axios** - Cliente HTTP
- **Zod** - Validación de schemas
- **React Router** - Enrutamiento
- **Sonner** - Notificaciones toast
- **shadcn/ui** - Componentes UI

## 🔒 Seguridad

### Notas Importantes

- **API Key**: El API key del admin NO se persiste en localStorage por seguridad. Debes ingresarla cada vez que abras la pestaña de Admin.
- **Validaciones**: Todas las entradas se validan tanto en cliente (Zod) como en servidor.
- **Errores**: Los errores de red y validación se manejan automáticamente con mensajes amigables.

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

## 🔄 Flujo de Uso

### Chat de Usuario

1. Ingresa un `session_id` (mínimo 3 caracteres)
2. Selecciona el idioma deseado
3. (Opcional) Activa "Audio Response" para solicitar respuestas con audio
4. Escribe mensajes en el chat
5. Si el audio está activado, las respuestas incluirán un botón "Play Audio" para reproducir
6. El historial se guarda automáticamente (incluido el audio)
7. Puedes limpiar el historial con el botón "Clear Chat"

### Panel de Admin

1. Ingresa tu API key en el campo de autenticación
2. **Trigger Ingest**: Opcionalmente especifica `kb_path` y ejecuta la ingesta
3. **Session Lookup**: Ingresa un `session_id` para ver los datos de la sesión
4. El indicador de salud muestra el estado del servicio

## 🌐 Endpoints de API

El frontend consume estos endpoints (definidos en `openapi.json`):

- `POST /api/v1/chat/` - Enviar mensaje de chat
- `POST /api/v1/admin/ingest` - Trigger ingesta (requiere X-API-Key)
- `GET /api/v1/admin/session/{session_id}` - Obtener sesión (requiere X-API-Key)
- `GET /api/health/` - Health check

## 🎯 Validaciones

- **session_id**: Mínimo 3 caracteres, máximo 100
- **message**: No puede estar vacío, máximo 5000 caracteres
- **audio_response**: Opcional, booleano (true/false)
- **API key**: Requerido para operaciones admin

## 🎵 Funcionalidad de Audio

### Activación y uso
- El toggle de audio (icono de volumen) activa/desactiva las respuestas con audio
- Cuando está activado, el campo `audio_response: true` se envía al backend
- Las respuestas incluirán el campo `sound_file_base64` con audio codificado en base64
- Un botón "Play Audio" aparece en los mensajes del asistente que tienen audio

### Almacenamiento
- La preferencia de audio se guarda en `localStorage` (`audioEnabled`)
- El audio se guarda junto con cada mensaje en el historial
- **Nota**: Los archivos de audio base64 pueden ocupar espacio significativo en localStorage (límite típico: 5-10 MB por dominio)

### Formato de audio
- El hook `use-audio-player.ts` asume formato MP3 por defecto
- El backend debe enviar audio compatible con el navegador (MP3, WAV, OGG)
- La reproducción usa la Web Audio API nativa del navegador

## 🐛 Troubleshooting

### El botón "Enviar" está deshabilitado
- Verifica que el `session_id` tenga al menos 3 caracteres
- Asegúrate de que el mensaje no esté vacío

### Error de red
- Verifica que el backend esté corriendo
- Confirma que la `baseURL` en `apiConfig.json` sea correcta
- Revisa la consola del navegador para más detalles

### Operaciones admin fallan
- Asegúrate de haber ingresado un API key válido
- Verifica que el backend requiera ese header específico

### El audio no se reproduce
- Verifica que el backend haya enviado el campo `sound_file_base64`
- Revisa la consola del navegador para errores de decodificación
- Asegúrate de que el formato sea MP3 compatible con el navegador
- Verifica que el audio esté activado en el toggle (icono de volumen)

## 📦 Deploy

```bash
# Build para producción
npm run build

# Los archivos estarán en dist/
# Puedes servirlos con cualquier servidor estático
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

## 🔗 Enlaces

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [TailwindCSS Documentation](https://tailwindcss.com/)
