export const commandHelp = (commands) => {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    for (const key in commands)
        console.log(`${commands[key].name}: ${commands[key].description}`);
};
