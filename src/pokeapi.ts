import { Cache } from "./pokecache.js";

const REAP_INTERVAL = 1000 * 60 * 60;
export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private locationsCache = new Cache<ShallowLocations>(REAP_INTERVAL);
  private locationCache = new Cache<Location>(REAP_INTERVAL);

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    const cached = this.locationsCache.get(url);
    if (cached) return cached;
    const val = await (await fetch(url)).json();
    this.locationsCache.add(url, val);
    return val;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.locationCache.get(url);
    if (cached) return cached;
    const val = await (await fetch(url)).json();
    this.locationCache.add(url, val);
    return val;
  }
}

type NameUrl = {
  name: string;
  url: string;
};

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NameUrl[];
};

export type Location = {
  encounter_method_rates: {
    encounter_method: NameUrl;
    version_details: {
      rate: number;
      version: NameUrl;
    }[];
  }[];
  game_index: number;
  id: number;
  location: NameUrl;
  name: string;
  names: {
    language: NameUrl;
    name: string;
  }[];
  pokemon_encounters: {
    pokemon: NameUrl;
    version_details: {
      encounter_details: {
        chance: number;
        condition_values: NameUrl[];
        max_level: number;
        method: NameUrl;
        min_level: number;
      }[];
      max_chance: number;
      version: NameUrl;
    }[];
  }[];
};
