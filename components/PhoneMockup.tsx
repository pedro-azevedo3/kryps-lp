import Image from "next/image";

interface PhoneMockupProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function PhoneMockup({ src, alt, className = "", priority }: PhoneMockupProps) {
  return (
    <div
      className={`relative w-[280px] sm:w-[300px] overflow-hidden rounded-[2.25rem] bg-[#FAFAFA] shadow-2xl ring-1 ring-black/5 transition-transform duration-500 hover:-translate-y-1 ${className}`}
    >
      <div className="relative aspect-[5/8] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-contain object-top"
          sizes="300px"
        />
      </div>
    </div>
  );
}
