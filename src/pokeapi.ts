import { Cache } from "./pokecache.js";

const REAP_INTERVAL = 1000 * 60 * 60;
export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private locationsCache = new Cache<ShallowLocations>(REAP_INTERVAL);
  private locationCache = new Cache<Location>(REAP_INTERVAL);
  private pokemonCache = new Cache<Pokemon>(REAP_INTERVAL);

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    const cached = this.locationsCache.get(url);
    if (cached) return cached;
    const val = await (await fetch(url)).json();
    this.locationsCache.add(url, val);
    return val;
  }

  async fetchLocation(name: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${name}`;
    const cached = this.locationCache.get(url);
    if (cached) return cached;
    const val: Location = await (await fetch(url)).json();
    this.locationCache.add(url, val);
    return val;
  }

  async fetchPokemon(name: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${name}`;
    const cached = this.pokemonCache.get(url);
    if (cached) return cached;
    const val: Pokemon = await (await fetch(url)).json();
    this.pokemonCache.add(url, val);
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

type Sprites = {
  back_default?: string | null,
  back_female?: string | null,
  back_shiny?: string | null,
  back_shiny_female?: string | null,
  front_default?: string | null,
  front_female?: string | null,
  front_shiny?: string | null,
  front_shiny_female?: string | null,
  back_gray?: string | null,
  back_transparent?: string | null,
  front_gray?: string | null,
  front_transparent?: string | null,
  back_shiny_transparent?: string | null,
  front_shiny_transparent?: string | null,
  animated?: Sprites;
};

type GameRoman = 'i' | 'ii' | 'iii' | 'iv' | 'v' | 'vi' | 'vii' | 'viii' | 'ix';
type GenerationRoman = `generation-${GameRoman}`;

export type Pokemon = {
  abilities: {
    ability: NameUrl;
    is_hidden: boolean;
    slot: number;
  }[];
  base_experience: number; // 36 to 608
  cries: {
    latest: string;
    legacy: string;
  };
  forms: NameUrl[];
  game_indices: {}[];
  height: number;
  held_items: unknown[];
  id: number;
  is_default: boolean;
  location_area_encounters: string;
  moves: {}[];
  name: string;
  order: number;
  past_abilities: {}[];
  past_types: unknown[];
  species: NameUrl;
  sprites: Sprites & {
    other: {
      dream_world: Sprites;
      home: Sprites;
      "official-artwork": Sprites;
      showdown: Sprites;
    }
    versions: {
      [K in GenerationRoman]: {
        "red-blue"?: Sprites;
        yellow?: Sprites;
        crystal?: Sprites;
        gold?: Sprites;
        silver?:  Sprites;
        emerald?: Sprites;
        "firered-leafgreen"?: Sprites;
        "ruby-sapphire"?: Sprites;
        "diamond-pearl"?: Sprites;
        "heartgold-soulsilver"?: Sprites;
        platinum?: Sprites;
        "scarlet-violet"?: Sprites;
        "black-white"?: Sprites;
        "omegaruby-alphasapphire"?: Sprites;
        "x-y"?: Sprites;
        "ultra-sun-ultra-moon"?: Sprites;
        "brilliant-diamond-shining-pearl"?: Sprites;
        icons?: Sprites;
      }
    }
  },
  stats: {
    base_stat: number;
    effort: number;
    stat: NameUrl;
  }[];
  types: {
    slot: number;
    type: NameUrl;
  }[];
  weight: number;
};