import Link from "next/link";
import "./globals.css";

export const metadata = { title: "페르소나 캐릭터 마켓" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="mx-auto max-w-5xl px-5 pb-16">
        <nav className="mb-12 flex flex-wrap justify-between gap-4 border-b border-black/10 py-6">
          <Link href="/" className="font-bold">페르소나 마켓</Link>
          <Link href="/characters/">캐릭터 목록</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
