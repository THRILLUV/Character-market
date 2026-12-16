import { CharacterCard } from "@/components/character-card";
import { characters, question } from "@/data/characters";

export default function Catalog() {
  return (
    <>
      <h1 className="mb-8 text-3xl font-bold">“{question}”</h1>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {characters.map(character => (
          <li key={character.id}><CharacterCard character={character} /></li>
        ))}
      </ul>
    </>
  );
}
