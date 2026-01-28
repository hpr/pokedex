import { State } from "./state.js";

export const commandCatch = async (state: State, name: string) => {
  console.log(`Throwing a Pokeball at ${name}...`);
  const poke = await state.pokeApi.fetchPokemon(name);
  const chance = Math.max(Math.min(0.01, .99 - (49 / 28600) * (poke.base_experience - 36)), .99);
  const caught = Math.random() < chance;
  if (!caught) {
    console.log(`${name} escaped!`);
    return;
  }
  console.log(`${name} was caught!`);
  state.pokedex[name] = poke;
  console.log("You may now inspect it with the inspect command.");
}
