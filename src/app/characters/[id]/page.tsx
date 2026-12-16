import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { characters, question } from "@/data/characters";

export function generateStaticParams() {
  return characters.map(({ id }) => ({ id: String(id) }));
}

export default async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const character = characters.find(item => String(item.id) === id);
  if (!character) notFound();

  return (
    <article className="mx-auto max-w-xl space-y-5">
      <Image src={character.imageUrl} width={128} height={128} alt="" />
      <h1 className="text-3xl font-bold">{character.name}</h1>
      <p className="text-violet-800">{character.category} · {character.tone}</p>
      <p>{character.description}</p>
      <h2 className="font-bold">대화 예시</h2>
      <p>{question}</p>
      <blockquote className="rounded-2xl bg-violet-100 p-5">{character.reply}</blockquote>
      <Link className="inline-block underline" href="/characters/">다른 말투 보기</Link>
    </article>
  );
}
