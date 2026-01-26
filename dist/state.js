import { createInterface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
export const initState = () => ({
    commands: getCommands(),
    rl: createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    }),
    pokeApi: new PokeAPI(),
    nextLocationsUrl: null,
    prevLocationsUrl: null,
});
