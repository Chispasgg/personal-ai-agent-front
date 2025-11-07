#!/bin/zsh

# Script de lanzamiento para una aplicación React

# Versión requerida de Node.js
REQUIRED_NODE_VERSION="22.21.0"
echo "version necesaria $REQUIRED_NODE_VERSION"

# Verificar Node.js
NODE_VERSION=$(node --version)
echo "Node.js version: $NODE_VERSION"

# Limpiar instalación anterior
echo "🧹 Limpiando instalación anterior..."
rm -rf node_modules package-lock.json dist

# Instalar dependencias
echo "Instalando dependencias..."
npm install

# npx update-browserslist-db@latest

# # Auditar y corregir vulnerabilidades
# echo "🔒 Auditando seguridad..."
# npm audit fix --force

# # Lint del código
# echo "🧪 Verificando código..."
# npm run lint

# Construir la aplicación
echo "Construyendo la aplicación..."
npm run build

# Iniciar el servidor de desarrollo
echo "Iniciando el servidor de desarrollo..."
npm run dev -- --host 0.0.0.0 --port 5173

# # ponemos en produccion
# npx serve -s dist -l tcp://0.0.0.0:5173

echo "La aplicación React está en ejecución."