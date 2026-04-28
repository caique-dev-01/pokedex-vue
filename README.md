# Meu Pokédex 🎮

Uma Pokédex moderna e interativa construída com Vue 3, exibindo os primeiros 20 Pokémons com informações detalhadas e características.

## 🌟 Funcionalidades

- ✨ Listagem dos 20 primeiros Pokémons
- 📊 Informações detalhadas de cada Pokémon (tipos, altura, peso, habilidades, estatísticas)
- 🎨 Interface moderna e responsiva
- 🔄 Consumo de dados da PokéAPI (API RESTful gratuita)
- 🛣️ Navegação com Vue Router
- 📱 Design mobile-first

## 📋 Tecnologias Utilizadas

### Core Framework
- **Vue.js 3.5.32** - Framework JavaScript progressivo para construção de interfaces
- **Vue Router 5.0.4** - Roteador oficial para Vue.js

### Build & Development
- **Vite 8.0.8** - Build tool moderno e rápido
- **@vitejs/plugin-vue 6.0.6** - Plugin Vue para Vite
- **vite-plugin-vue-devtools 8.1.1** - Ferramentas de desenvolvimento para Vue

### Utilitários
- **oxfmt 0.45.0** - Formatador de código

### API
- **PokéAPI (https://pokeapi.co/)** - API RESTful gratuita com dados de Pokémons

## 🏗️ Estrutura do Projeto

```
src/
├── components/
│   └── PokemonCard.vue       # Componente card para exibir Pokémons
├── views/
│   ├── HomeView.vue          # Página inicial com listagem de Pokémons
│   └── DetailView.vue        # Página de detalhes do Pokémon
├── services/
│   └── pokemonApi.js         # Serviço para consumo da PokéAPI
├── router/
│   └── index.js              # Configuração do Vue Router
├── App.vue                   # Componente raiz
└── main.js                   # Entrada da aplicação
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js ^20.19.0 ou >=22.12.0
- npm ou yarn

### Instalação

1. Clone o repositório (ou navegue até a pasta do projeto)
2. Instale as dependências:
```bash
npm install
```

### Desenvolvimento

Execute o servidor de desenvolvimento:
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173` (ou a porta configurada pelo Vite)

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados estarão em `dist/`

### Preview da Build

```bash
npm run preview
```

## 📝 Formatação de Código

Para formatar o código:
```bash
npm run format
```

## 🎯 Recursos da Aplicação

### Página Home
- Grid responsivo com 20 Pokémons
- Cards com imagem, nome, ID e tipos
- Links clicáveis para detalhes
- Loading state durante carregamento

### Página de Detalhes
- Imagem em alta resolução
- Informações físicas (altura, peso)
- Tipos do Pokémon com cores personalizadas
- Descrição do Pokémon (em Português quando disponível)
- Lista de habilidades (indica habilidades ocultas)
- Gráfico de estatísticas (HP, Ataque, Defesa, Ataque Especial, Defesa Especial, Velocidade)
- Botão para voltar à página inicial

## 🎨 Design

- **Paleta de cores**: Gradiente roxo (usado no hero da página de detalhes)
- **Cores de tipos**: Cada tipo de Pokémon tem uma cor específica conforme a tipagem oficial
- **Responsividade**: Funciona perfeitamente em desktop, tablet e mobile
- **Animações**: Transições suaves ao passar o mouse nos cards e navegar

## 🔌 Integração com API

O projeto consome os seguintes endpoints da PokéAPI:
- `GET /pokemon` - Lista de Pokémons com paginação
- `GET /pokemon/{id}` - Detalhes de um Pokémon específico
- `GET /pokemon-species/{id}` - Informações da espécie (descrição, habitat)

## 📱 Responsividade

- Desktop: Grid com 5-6 colunas
- Tablet: Grid com 3-4 colunas
- Mobile: Grid com 2-3 colunas

## 🛠️ Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Faz build para produção |
| `npm run preview` | Preview da build em produção |
| `npm run format` | Formata código com oxfmt |

## 🎮 Pokémons na Pokédex

A aplicação exibe os primeiros 20 Pokémons:
1. Bulbasaur - Grass/Poison
2. Ivysaur - Grass/Poison
3. Venusaur - Grass/Poison
4. Charmander - Fire
5. Charmeleon - Fire
6. Charizard - Fire/Flying
7. Squirtle - Water
8. Wartortle - Water
9. Blastoise - Water
10. Caterpie - Bug
11. Metapod - Bug
12. Butterfree - Bug/Flying
13. Weedle - Bug/Poison
14. Kakuna - Bug/Poison
15. Beedrill - Bug/Poison
16. Pidgeot - Normal/Flying
17. Pidgeotto - Normal/Flying
18. Pidgeot - Normal/Flying
19. Spearow - Normal/Flying
20. Fearow - Normal/Flying

## 📄 Licença

Este projeto é gratuito e pode ser usado livremente para fins educacionais.

## 🙏 Créditos

- [PokéAPI](https://pokeapi.co/) - Dados dos Pokémons
- [Vue.js](https://vuejs.org/) - Framework JavaScript
- [Vite](https://vitejs.dev/) - Build tool

## 🛠️ Setup Recomendado para IDE

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (desabilite Vetur)

## 🌐 Setup Recomendado para Browser

- Navegadores baseados em Chromium (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

---

Desenvolvido com ❤️ usando Vue 3
