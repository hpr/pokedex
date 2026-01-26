import { createInterface } from "readline";
import { getCommands } from "./commands.js";
export const cleanInput = (s) => s.toLowerCase().trim().split(" ").filter(x => x);
export const startREPL = () => {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    rl.prompt();
    const commands = getCommands();
    rl.on("line", (line) => {
        const words = cleanInput(line);
        if (!words.length)
            return rl.prompt();
        const cmd = words[0];
        if (commands[cmd])
            commands[cmd].callback(commands);
        else
            console.log("Unknown command");
        rl.prompt();
    });
};
