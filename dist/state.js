import { createInterface } from "readline";
import { getCommands } from "./commands.js";
export const initState = () => ({
    commands: getCommands(),
    rl: createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    }),
});
