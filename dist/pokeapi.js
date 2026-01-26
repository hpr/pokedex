export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    constructor() { }
    async fetchLocations(pageURL) {
        return await (await fetch(pageURL ?? `${PokeAPI.baseURL}/location-area`)).json();
    }
    async fetchLocation(locationName) {
        return await (await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`)).json();
    }
}
