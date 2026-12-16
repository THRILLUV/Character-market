import Link from "next/link";

export default function Home() {
  return (
    <section className="rounded-3xl bg-violet-100 px-6 py-20 text-center">
      <h1 className="text-4xl font-bold leading-tight">내 AI가 어떤 말투로 답하면 좋을까요?</h1>
      <p className="mt-5">같은 고민에 여섯 캐릭터가 어떻게 답하는지 비교해 보세요.</p>
      <Link className="mt-8 inline-block rounded-full bg-violet-800 px-6 py-3 text-white" href="/characters/">
        말투 비교하기 →
      </Link>
    </section>
  );
}
