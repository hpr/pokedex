import { State } from "./state.js";

export const commandExplore = async (state: State, name: string) => {
  console.log("Exploring pastoria-city-area...");
  const loc = await state.pokeApi.fetchLocation(name);
  console.log("Found Pokemon:");
  console.log(loc.pokemon_encounters.map(pe => ` - ${pe.pokemon.name}`).join("\n"));
}