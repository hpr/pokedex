import { createInterface } from "readline";
export const cleanInput = (s) => s.toLowerCase().trim().split(" ").filter(x => x);
export const startREPL = () => {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    rl.prompt();
    rl.on("line", (line) => {
        const words = cleanInput(line);
        if (!words.length)
            return rl.prompt();
        console.log(`Your command was: ${words[0]}`);
        rl.prompt();
    });
};
