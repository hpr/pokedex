import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Get help",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Display location areas one page at a time, run to see the next page",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Display location areas one page at a time, run to see the previous page",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description: "List the Pokemon in an area",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catch a Pokemon by name",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspect a caught Pokemon by name",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "View your Pokedex",
      callback: commandPokedex,
    }
  };
}
