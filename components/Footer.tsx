import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-border)] bg-[color:var(--color-bg)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 sm:flex-row sm:justify-between">
        <Image
          src="/logo-wordmark.png"
          alt="Kryps"
          width={90}
          height={51}
          className="h-7 w-auto"
        />
        <p className="text-sm text-[color:var(--color-text-secondary)]">
          © {new Date().getFullYear()} Kryps. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
