import Link from "next/link";
import Image from "next/image";
import type { Character } from "@/data/characters";

export function CharacterCard({ character }: { character: Character }) {
  return (
    <Link href={`/characters/${character.id}/`} className="block h-full rounded-3xl bg-white p-5 shadow-sm hover:shadow-md">
      <Image src={character.imageUrl} width={80} height={80} alt="" />
      <h2 className="mt-4 text-xl font-bold">{character.name}</h2>
      <p className="my-2 text-sm text-violet-800">{character.category} · {character.tone}</p>
      <p>“{character.reply}”</p>
    </Link>
  );
}
