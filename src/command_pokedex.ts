import { State } from "./state.js";

export const commandPokedex = async (state: State, name: string) => {
  console.log("Your Pokedex:");
  console.log(Object.keys(state.pokedex).map(k => ` - ${k}`).join("\n"));
}
