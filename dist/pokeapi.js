import { Cache } from "./pokecache.js";
const REAP_INTERVAL = 1000 * 60 * 60;
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    locationsCache = new Cache(REAP_INTERVAL);
    locationCache = new Cache(REAP_INTERVAL);
    async fetchLocations(pageURL) {
        const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
        const cached = this.locationsCache.get(url);
        if (cached)
            return cached;
        const val = await (await fetch(url)).json();
        this.locationsCache.add(url, val);
        return val;
    }
    async fetchLocation(locationName) {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
        const cached = this.locationCache.get(url);
        if (cached)
            return cached;
        const val = await (await fetch(url)).json();
        this.locationCache.add(url, val);
        return val;
    }
}
