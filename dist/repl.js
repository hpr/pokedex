import { initState } from "./state.js";
export const cleanInput = (s) => s.toLowerCase().trim().split(" ").filter(x => x);
export const startREPL = () => {
    const state = initState();
    const { commands, rl } = state;
    rl.prompt();
    rl.on("line", (line) => {
        const words = cleanInput(line);
        if (!words.length)
            return rl.prompt();
        const cmd = words[0];
        if (commands[cmd])
            commands[cmd].callback(state);
        else
            console.log("Unknown command");
        rl.prompt();
    });
};
