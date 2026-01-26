import { State } from "./state.js";

export const commandMap = async (state: State) => {
  if (state.prevLocationsUrl && !state.nextLocationsUrl) {
    console.log("You're on the last page");
    return;
  }
  const locs = await state.pokeApi.fetchLocations(state.nextLocationsUrl ?? undefined);
  state.prevLocationsUrl = locs.previous;
  state.nextLocationsUrl = locs.next;
  console.log(locs.results.map(r => r.name).join("\n"));
}

export const commandMapb = async (state: State) => {
  if (!state.prevLocationsUrl) {
    console.log("You're on the first page");
    return;
  }
  const locs = await state.pokeApi.fetchLocations(state.prevLocationsUrl);
  state.prevLocationsUrl = locs.previous;
  state.nextLocationsUrl = locs.next;
  console.log(locs.results.map(r => r.name).join("\n"));
}