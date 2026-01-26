import { State } from "./state.js";

export const commandExit = async (state: State) => {
  console.log("Closing the Pokedex... Goodbye!");
  state.rl.close();
  process.exit(0);
}