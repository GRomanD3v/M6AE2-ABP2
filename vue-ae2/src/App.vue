<script setup>
import { useStore } from 'vuex';
import { computed } from 'vue';

// Accedemos al store de Vuex
const store = useStore();

// Usamos una propiedad computada para obtener los datos del getter
const personajes = computed (() => store.getters.listaDePersonajes);
</script>

<template>
  <div class="main-container">
    <h1>Lista de Personajes Pokémon</h1>
    
    <div class="cards-container">
      <div v-for="personaje in personajes" :key="personaje.id" class="glass-card">
        <h2>{{ personaje.nombre }}</h2>
        <p>{{ personaje.descripcion }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.main-container {
  background-color: white;
  color: black;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  min-height: 100vh;
}

h1 {
  color: #333;
  text-align: center;
  margin-bottom: 20px;
}

.cards-container {
  display: flex;
  flex-direction: column;
  gap: 25px;
  width: 100%;
  max-width: 600px;
}

.glass-card {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px); 
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3); 
  padding: 25px;
  transition: transform 0.3s ease-in-out;
}

.glass-card:hover {
  transform: translateY(-5px);
}

h2{
  color: #007bff;
  margin-top: 0; 
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  padding-bottom: 10px;
}

p{
  color: #555;
  line-height: 1.6;
}
</style>