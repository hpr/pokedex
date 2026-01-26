export const commandExit = (state) => {
    console.log("Closing the Pokedex... Goodbye!");
    state.rl.close();
    process.exit(0);
};
