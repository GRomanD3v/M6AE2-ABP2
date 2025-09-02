import { createStore } from 'vuex';

const state = {
    personajes: [
        {
          id: '1',
          nombre: 'Pikachu',
          descripcion: 'Un pequeño y adorable Pokémon de tipo eléctrico...'
        },
        {
          id: '2',
          nombre: 'Kakuna',
          descripcion: 'La etapa de crisálida de Weedle...'
        },
        {
          id: '3',
          nombre: 'Beedrill',
          descripcion: 'Un feroz Pokémon tipo bicho/veneno...'
        },
        {
          id: '4',
          nombre: 'Metapod',
          descripcion: 'La etapa de crisálida de Caterpie...'
        },{
          id: '5',
          nombre: 'Rattata',
          descripcion: 'Un Pokémon de tipo normal muy común...'
        }

    ]
};

// Definimos getters para obtener datos del estado 
const getters = {
    // Este getter nos devuelve el listado completo de personajes
    listaDePersonajes: (state) => state.personajes
};

// se crea y exporta el store de Vuex
export default createStore({
    state,
    getters
});