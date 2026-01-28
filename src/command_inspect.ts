import { State } from "./state.js";

export const commandInspect = async (state: State, name: string) => {
  if (!state.pokedex[name]) {
    console.log("you have not caught that pokemon");
    return;
  }
  const p = state.pokedex[name];
  console.log(`Name: ${name}`);
  console.log(`Height: ${p.height}`);
  console.log(`Weight: ${p.weight}`);
  console.log("Stats:");
  ["hp", "attack", "defense", "special-attack", "special-defense", "speed"].forEach(key => {
    console.log(`  -${key}: ${p.stats.find(s => s.stat.name === key)?.base_stat}`);
  });
  console.log("Types:");
  p.types.forEach(t => {
    console.log(`  - ${t.type.name}`);
  });
}
