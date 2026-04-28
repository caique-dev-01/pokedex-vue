<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { pokemonApi } from '../services/pokemonApi'

const route = useRoute()
const pokemon = ref(null)
const species = ref(null)
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    loading.value = true
    error.value = null

    const pokemonId = route.params.id

    // Busca detalhes do Pokémon
    const pokemonData = await pokemonApi.getPokemonDetail(pokemonId)
    pokemon.value = pokemonApi.formatPokemonData(pokemonData)

    // Busca informações da espécie
    const speciesData = await pokemonApi.getPokemonSpecies(pokemonId)
    species.value = speciesData
  } catch (err) {
    error.value = 'Erro ao carregar detalhes do Pokémon.'
    console.error(err)
  } finally {
    loading.value = false
  }
})

// Obtém descrição em português ou inglês
const getDescription = () => {
  if (!species.value) return ''
  const ptDescription = species.value.flavor_text_entries.find(
    (entry) => entry.language.name === 'pt'
  )
  const enDescription = species.value.flavor_text_entries.find(
    (entry) => entry.language.name === 'en'
  )
  return (ptDescription || enDescription)?.flavor_text || ''
}
</script>

<template>
  <div class="pokemon-detail">
    <RouterLink to="/" class="back-button">← Voltar</RouterLink>

    <div v-if="loading" class="loading">
      <p>Carregando detalhes...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>{{ error }}</p>
    </div>

    <div v-else-if="pokemon" class="detail-content">
      <div class="hero">
        <div class="image-section">
          <img :src="pokemon.image" :alt="pokemon.name" class="pokemon-image" />
        </div>
        <div class="info-section">
          <div class="title-block">
            <h1>{{ pokemon.name }}</h1>
            <p class="id">#{{ String(pokemon.id).padStart(4, '0') }}</p>
          </div>

          <div class="types-section">
            <h3>Tipos</h3>
            <div class="types">
              <span
                v-for="type in pokemon.types"
                :key="type.name"
                class="type-badge"
                :style="{ backgroundColor: type.color }"
              >
                {{ type.name }}
              </span>
            </div>
          </div>

          <div class="physical-info">
            <div class="info-item">
              <h4>Altura</h4>
              <p>{{ pokemon.height }} m</p>
            </div>
            <div class="info-item">
              <h4>Peso</h4>
              <p>{{ pokemon.weight }} kg</p>
            </div>
            <div class="info-item">
              <h4>Exp. Base</h4>
              <p>{{ pokemon.baseExperience }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="details-section">
        <div class="section">
          <h3>Descrição</h3>
          <p class="description">{{ getDescription() }}</p>
        </div>

        <div class="section">
          <h3>Habilidades</h3>
          <div class="abilities">
            <div v-for="ability in pokemon.abilities" :key="ability.name" class="ability-item">
              <span class="ability-name">{{ ability.name }}</span>
              <span v-if="ability.isHidden" class="hidden-badge">Oculta</span>
            </div>
          </div>
        </div>

        <div class="section">
          <h3>Estatísticas</h3>
          <div class="stats">
            <div v-for="stat in pokemon.stats" :key="stat.name" class="stat-item">
              <span class="stat-name">{{ stat.name }}</span>
              <div class="stat-bar">
                <div class="stat-fill" :style="{ width: (stat.value / 255) * 100 + '%' }"></div>
              </div>
              <span class="stat-value">{{ stat.value }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pokemon-detail {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.back-button {
  display: inline-block;
  margin-bottom: 30px;
  padding: 10px 20px;
  background: #667eea;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.back-button:hover {
  background: #764ba2;
  transform: translateX(-5px);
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

.detail-content {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  padding: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  align-items: center;
}

.image-section {
  display: flex;
  justify-content: center;
  align-items: center;
}

.pokemon-image {
  width: 100%;
  max-width: 300px;
  height: auto;
  filter: drop-shadow(0 0 20px rgba(0, 0, 0, 0.2));
}

.info-section {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.title-block h1 {
  margin: 0;
  font-size: 48px;
  font-weight: 700;
}

.id {
  margin: 5px 0 0 0;
  font-size: 18px;
  opacity: 0.9;
}

.types-section h3,
.physical-info h4 {
  margin: 0 0 10px 0;
  font-weight: 600;
  font-size: 14px;
  text-transform: uppercase;
  opacity: 0.9;
}

.types {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.type-badge {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 20px;
  color: white;
  font-weight: 600;
  font-size: 12px;
  text-transform: uppercase;
  background: rgba(255, 255, 255, 0.2);
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.physical-info {
  display: flex;
  gap: 30px;
}

.info-item {
  flex: 1;
}

.info-item p {
  margin: 5px 0 0 0;
  font-size: 24px;
  font-weight: 700;
}

.details-section {
  padding: 40px;
}

.section {
  margin-bottom: 40px;
}

.section:last-child {
  margin-bottom: 0;
}

.section h3 {
  margin: 0 0 20px 0;
  font-size: 24px;
  font-weight: 700;
  color: #333;
  border-bottom: 3px solid #667eea;
  padding-bottom: 10px;
}

.description {
  font-size: 16px;
  line-height: 1.6;
  color: #666;
  margin: 0;
}

.abilities {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ability-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 15px;
  background: #f5f5f5;
  border-radius: 6px;
  border-left: 4px solid #667eea;
}

.ability-name {
  font-weight: 600;
  color: #333;
}

.hidden-badge {
  margin-left: auto;
  padding: 4px 8px;
  background: #ffc107;
  color: #333;
  font-size: 12px;
  font-weight: 600;
  border-radius: 4px;
}

.stats {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.stat-item {
  display: grid;
  grid-template-columns: 100px 1fr 50px;
  gap: 15px;
  align-items: center;
}

.stat-name {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.stat-bar {
  height: 20px;
  background: #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
}

.stat-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea, #764ba2);
  transition: width 0.3s ease;
}

.stat-value {
  text-align: right;
  font-weight: 600;
  color: #667eea;
}

@media (max-width: 768px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 30px 20px;
  }

  .title-block h1 {
    font-size: 36px;
  }

  .physical-info {
    flex-direction: column;
    gap: 15px;
  }

  .stat-item {
    grid-template-columns: 80px 1fr 40px;
    gap: 10px;
  }

  .details-section {
    padding: 30px 20px;
  }
}
</style>
