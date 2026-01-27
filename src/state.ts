import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  commands: Record<string, CLICommand>;
  rl: Interface;
  pokeApi: PokeAPI;
  nextLocationsUrl: string | null;
  prevLocationsUrl: string | null;
  pokedex: Record<string, Pokemon>;
};

export const initState = (): State => ({
  commands: getCommands(),
  rl: createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  }),
  pokeApi: new PokeAPI(),
  nextLocationsUrl: null,
  prevLocationsUrl: null,
  pokedex: {},
});