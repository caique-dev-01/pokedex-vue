<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  pokemon: {
    type: Object,
    required: true,
  },
})

const imageUrl = computed(() => {
  return (
    props.pokemon.image ||
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${props.pokemon.id}.png`
  )
})
</script>

<template>
  <RouterLink :to="`/pokemon/${pokemon.id}`" class="pokemon-card">
    <div class="card-image">
      <img :src="imageUrl" :alt="pokemon.name" />
    </div>
    <div class="card-content">
      <h3>{{ pokemon.name }}</h3>
      <p class="pokemon-id">#{{ String(pokemon.id).padStart(4, '0') }}</p>
      <div class="types">
        <span v-for="type in pokemon.types" :key="type.name" class="type-badge" :style="{ backgroundColor: type.color }">
          {{ type.name }}
        </span>
      </div>
    </div>
  </RouterLink>
</template>

<style scoped>
.pokemon-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.pokemon-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}

.card-image {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
}

.card-image img {
  width: 100%;
  height: auto;
  max-width: 150px;
  object-fit: contain;
}

.card-content {
  padding: 15px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.card-content h3 {
  margin: 0 0 5px 0;
  font-size: 18px;
  color: #333;
  font-weight: 600;
}

.pokemon-id {
  margin: 0 0 10px 0;
  color: #999;
  font-size: 12px;
  font-weight: 500;
}

.types {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}

.type-badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  color: white;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
}
</style>
