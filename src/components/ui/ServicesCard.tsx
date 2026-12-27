import Image from 'next/image';

interface HoverCardProps {
  title: string;
  imageSrc: string;
  priority?: boolean;
}

export default function ServicesCard({ title, imageSrc, priority = false }: HoverCardProps) {
  return (
    <div className="group relative flex aspect-[16/10] w-full max-w-[416px] flex-col overflow-hidden rounded-[24px] border border-white/50 bg-white/10 backdrop-blur-[15px] transition-colors duration-300 ease-in-out hover:bg-[#FD853A] sm:rounded-[32px]">
      <h2 className="z-30 flex min-h-14 shrink-0 items-center border-b-2 border-[#F9FAFB]/30 px-4 font-medium text-[18px] text-white sm:px-5 sm:text-[22px] lg:text-[24px]">
        {title}
      </h2>

      <div className="relative m-3 min-h-0 flex-1 overflow-hidden rounded-xl bg-white sm:m-4">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 33vw"
          className="z-20 object-contain"
          priority={priority}
        />
      </div>
    </div>
  );
}
