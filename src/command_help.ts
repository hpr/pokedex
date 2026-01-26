import { State } from "./state.js";

export const commandHelp = async (state: State) => {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:\n");
  for (const key in state.commands) console.log(`${state.commands[key].name}: ${state.commands[key].description}`);
}