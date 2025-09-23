let b2w2PokemonList = [];

const getB2W2PokemonList = async () => {
  const url = "https://pokeapi.co/api/v2/pokedex/9/";
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Pokedex de B2W2 não encontrada.");
    const data = await response.json();
    return data.pokemon_entries.map((entry) => entry.pokemon_species.name);
  } catch (error) {
    console.error("Erro ao buscar lista de Pokémon de B2W2:", error);
    return [];
  }
};

export const fetchRandomPokemon = async () => {
  try {
    if (b2w2PokemonList.length === 0) {
      console.log("Buscando lista de Pokémon de B2W2 pela primeira vez...");
      b2w2PokemonList = await getB2W2PokemonList();
      if (b2w2PokemonList.length === 0)
        throw new Error("A lista de Pokémon está vazia.");
    }

    const randomIndex = Math.floor(Math.random() * b2w2PokemonList.length);
    const randomPokemonName = b2w2PokemonList[randomIndex];

    const url = `https://pokeapi.co/api/v2/pokemon/${randomPokemonName}`;
    const response = await fetch(url);
    if (!response.ok)
      throw new Error(`Pokémon ${randomPokemonName} não encontrado.`);
    const data = await response.json();

    const spriteUrl = `https://cdn.jsdelivr.net/gh/msikma/pokesprite@master/pokemon-gen8/regular/${data.name}.png`;

    return {
      name: data.name,
      sprite: spriteUrl,
    };
  } catch (error) {
    console.error("Erro ao buscar Pokémon:", error);
    return null;
  }
};
