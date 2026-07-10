import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--color-border)] bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="#top" className="flex items-center">
          <Image
            src="/logo-wordmark.png"
            alt="Kryps"
            width={110}
            height={62}
            className="h-9 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#features"
            className="text-sm font-medium text-black/70 transition hover:text-black"
          >
            Funcionalidades
          </Link>
          <Link
            href="#como-funciona"
            className="text-sm font-medium text-black/70 transition hover:text-black"
          >
            Como funciona
          </Link>
          <Link
            href="#faq"
            className="text-sm font-medium text-black/70 transition hover:text-black"
          >
            Perguntas frequentes
          </Link>
        </nav>

        <Link
          href="#download"
          className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:bg-[color:var(--color-orange)]"
        >
          Baixar agora
        </Link>
      </div>
    </header>
  );
}
