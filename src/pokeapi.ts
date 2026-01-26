export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() { }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    return await (await fetch(pageURL ?? `${PokeAPI.baseURL}/location-area`)).json();
  }

  async fetchLocation(locationName: string): Promise<Location> {
    return await (await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`)).json();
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
