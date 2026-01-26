export const commandExit = async (state) => {
    console.log("Closing the Pokedex... Goodbye!");
    state.rl.close();
    process.exit(0);
};
