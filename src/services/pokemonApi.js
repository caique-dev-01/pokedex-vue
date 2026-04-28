const BASE_URL = 'https://pokeapi.co/api/v2'

export const pokemonApi = {
  // Busca lista de Pokémons com paginação
  async getPokemons(limit = 20, offset = 0) {
    try {
      const response = await fetch(
        `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
      )
      if (!response.ok) throw new Error('Erro ao buscar Pokémons')
      const data = await response.json()
      return data.results
    } catch (error) {
      console.error('Erro na API:', error)
      throw error
    }
  },

  // Busca detalhes de um Pokémon específico
  async getPokemonDetail(pokemonId) {
    try {
      const response = await fetch(`${BASE_URL}/pokemon/${pokemonId}`)
      if (!response.ok) throw new Error('Erro ao buscar detalhes do Pokémon')
      const data = await response.json()
      return data
    } catch (error) {
      console.error('Erro na API:', error)
      throw error
    }
  },

  // Busca informações da espécie (descrição, habitat, etc)
  async getPokemonSpecies(pokemonId) {
    try {
      const response = await fetch(`${BASE_URL}/pokemon-species/${pokemonId}`)
      if (!response.ok) throw new Error('Erro ao buscar espécie do Pokémon')
      const data = await response.json()
      return data
    } catch (error) {
      console.error('Erro na API:', error)
      throw error
    }
  },

  // Formata dados do Pokémon para exibição
  formatPokemonData(pokemon) {
    return {
      id: pokemon.id,
      name: pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1),
      height: pokemon.height / 10, // Convert dm to m
      weight: pokemon.weight / 10, // Convert hg to kg
      image:
        pokemon.sprites.other['official-artwork'].front_default ||
        pokemon.sprites.front_default,
      types: pokemon.types.map((t) => ({
        name: getTypeNamePT(t.type.name),
        color: getTypeColor(t.type.name),
      })),
      abilities: pokemon.abilities.map((a) => ({
        name: a.ability.name.charAt(0).toUpperCase() + a.ability.name.slice(1),
        isHidden: a.is_hidden,
      })),
      stats: pokemon.stats.map((s) => ({
        name: getStatNamePT(s.stat.name),
        value: s.base_stat,
      })),
      baseExperience: pokemon.base_experience,
    }
  },
}

// Função auxiliar para nomes de tipos em português
function getTypeNamePT(type) {
  const typeNames = {
    normal: 'Normal',
    fire: 'Fogo',
    water: 'Água',
    electric: 'Elétrico',
    grass: 'Grama',
    ice: 'Gelo',
    fighting: 'Luta',
    poison: 'Veneno',
    ground: 'Terra',
    flying: 'Voador',
    psychic: 'Psíquico',
    bug: 'Inseto',
    rock: 'Rocha',
    ghost: 'Fantasma',
    dragon: 'Dragão',
    dark: 'Sombrio',
    steel: 'Metal',
    fairy: 'Fada',
  }
  return typeNames[type] || 'Desconhecido'
}

// Função auxiliar para nomes de estatísticas em português
function getStatNamePT(stat) {
  const statNames = {
    hp: 'HP',
    attack: 'Ataque',
    defense: 'Defesa',
    'special-attack': 'Ataque Especial',
    'special-defense': 'Defesa Especial',
    speed: 'Velocidade',
  }
  return statNames[stat] || stat.replace('-', ' ')
}

// Função auxiliar para cores de tipos
function getTypeColor(type) {
  const colors = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
  }
  return colors[type] || '#999999'
}
