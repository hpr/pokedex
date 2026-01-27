import { initState } from "./state.js";
export const cleanInput = (s) => s.toLowerCase().trim().split(" ").filter(x => x);
export const startREPL = () => {
    const state = initState();
    const { commands, rl } = state;
    rl.prompt();
    rl.on("line", async (line) => {
        const words = cleanInput(line);
        if (!words.length)
            return rl.prompt();
        const [cmd, ...args] = words;
        if (commands[cmd]) {
            try {
                await commands[cmd].callback(state, ...args);
            }
            catch (e) {
                console.error(e);
            }
        }
        else
            console.log("Unknown command");
        rl.prompt();
    });
};
