<script setup>
import { ref, onMounted } from 'vue'
import PokemonCard from '../components/PokemonCard.vue'
import { pokemonApi } from '../services/pokemonApi'

const pokemons = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    loading.value = true
    error.value = null

    // Busca a lista de 20 Pokémons
    const results = await pokemonApi.getPokemons(20, 0)

    // Para cada Pokémon, busca seus detalhes
    const pokemonDetails = await Promise.all(
      results.map(async (pokemon) => {
        const details = await pokemonApi.getPokemonDetail(pokemon.name)
        return pokemonApi.formatPokemonData(details)
      })
    )

    pokemons.value = pokemonDetails
  } catch (err) {
    error.value = 'Erro ao carregar Pokémons. Tente novamente mais tarde.'
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="home-view">
    <div class="header">
      <h1>Pokédex</h1>
      <p>Explore os primeiros 20 Pokémons</p>
    </div>

    <div v-if="loading" class="loading">
      <p>Carregando Pokémons...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>{{ error }}</p>
    </div>

    <div v-else class="pokemon-grid">
      <PokemonCard v-for="pokemon in pokemons" :key="pokemon.id" :pokemon="pokemon" />
    </div>
  </div>
</template>

<style scoped>
.home-view {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  text-align: center;
  margin-bottom: 40px;
  padding: 20px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px;
}

.header h1 {
  margin: 0 0 10px 0;
  font-size: 48px;
  font-weight: 700;
}

.header p {
  margin: 0;
  font-size: 18px;
  opacity: 0.9;
}

.pokemon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  padding: 20px 0;
}

.loading,
.error {
  text-align: center;
  padding: 40px 20px;
  font-size: 18px;
  border-radius: 8px;
}

.loading {
  background: #f0f0f0;
  color: #666;
}

.error {
  background: #fee;
  color: #c33;
}

@media (max-width: 768px) {
  .pokemon-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 15px;
  }

  .header h1 {
    font-size: 36px;
  }
}
</style>
