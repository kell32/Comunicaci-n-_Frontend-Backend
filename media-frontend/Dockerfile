# Etapa 1: Construcción
FROM node:20-alpine as build-step
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --configuration=production

# Etapa 2: Servidor Nginx
FROM nginx:1.23-alpine
# Copiamos los archivos de Angular (ruta para Angular 17/18)
COPY --from=build-step /app/dist/media-frontend/browser /usr/share/nginx/html

# IMPORTANTE: Copiamos tu configuración de Nginx al contenedor
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]