import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => void;
};

export type State = {
  commands: Record<string, CLICommand>;
  rl: Interface;
};

export const initState = (): State => ({
  commands: getCommands(),
  rl: createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  }),
});