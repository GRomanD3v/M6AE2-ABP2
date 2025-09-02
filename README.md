# Ejercicio M6AE2 - ABP2 Templates y rendering en Vue
### Autor: Gonzalo Román
### Repositorio: https://github.com/GRomanD3v/M6AE2-ABP2.git
---
# Aprendizaje esperado:
Utilizar la sintaxis de templates de Vuex para el despliegue de valores
y variables que den solución a un requerimiento.

---
# Proyecto: Lista de Personajes Vuex
Este proyecto es una aplicación web simple desarrollada con Vue.js y Vite que muestra una lista de personajes ficticios. La aplicación se ha creado con fines educativos para demostrar el uso de las directivas de Vue y la gestión de estado con Vuex.

---

### Requerimientos Cumplidos
El desarrollo de esta aplicación se ha realizado cumpliendo los siguientes requisitos:

- Uso de Vue y sus directivas: Se utiliza la directiva v-for para iterar sobre la lista de personajes y la sintaxis de {{ }} para mostrar sus datos en el template.

- Estructura de Vue: El proyecto sigue la estructura estándar de un componente de archivo único (.vue), separando el código JavaScript, el HTML y el CSS en un solo archivo (App.vue).

- Recorrido de arreglo: La aplicación recorre un arreglo de objetos para mostrar el nombre y la descripcion de cada personaje.

- Datos definidos en un objeto: Los datos de los personajes están centralizados y definidos en un objeto dentro de un store de Vuex, lo que facilita su gestión y acceso desde cualquier componente de la aplicación.

---

### Instalación y Uso
Para ejecutar este proyecto en tu máquina local, sigue estos pasos:

- 1. Clona o descarga el repositorio.
git clone <URL_DEL_REPOSITORIO>

- 2. Navega al directorio del proyecto.
cd vue-ae2

- 3. Instala las dependencias necesarias.
Este proyecto requiere Vuex para la gestión de estado.
npm install

- 4. Inicia el servidor de desarrollo.
npm run dev

- 5. Abre tu navegador y visita la dirección que se muestra en la terminal (ej. http://localhost:5173).