import Image from "next/image";
import { ExternalLink, FileText } from "lucide-react";
import type { GraphicDesignAsset } from "@/data/graphicDesign";

interface GraphicDesignGalleryProps {
  assets: GraphicDesignAsset[];
}

export default function GraphicDesignGallery({ assets }: GraphicDesignGalleryProps) {
  const imageCount = assets.filter((asset) => asset.type === "image").length;
  const pdfCount = assets.filter((asset) => asset.type === "pdf").length;

  return (
    <section
      id="graphic-design"
      aria-labelledby="graphic-design-title"
      className="w-full scroll-mt-8 pt-12"
    >
      <div className="mb-8 flex flex-col gap-3 sm:mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B4531D]">
          Complete collection
        </p>
        <h2
          id="graphic-design-title"
          className="text-3xl font-semibold text-[#344054] sm:text-4xl"
        >
          Graphic Design Gallery
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-[#667085]">
          Browse all {imageCount} graphic designs and {pdfCount} PDF documents. Select any item
          to open it in a new tab.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {assets.map((asset) => (
          <article
            key={asset.src}
            className="overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white shadow-sm transition-shadow hover:shadow-lg"
          >
            <a
              href={asset.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${asset.title}${asset.type === "pdf" ? " PDF" : ""} in a new tab`}
              className="group block focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#FD853A]"
            >
              {asset.type === "image" ? (
                <div className="relative aspect-[4/5] overflow-hidden bg-[#F2F4F7]">
                  <Image
                    src={asset.src}
                    alt={asset.title}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/5] flex-col items-center justify-center gap-4 bg-[#FFF7F2] px-6 text-center text-[#9A4D1C] transition-colors group-hover:bg-[#FFF1E8]">
                  <FileText size={56} strokeWidth={1.5} aria-hidden="true" />
                  <span className="rounded-full border border-[#F5C09C] px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                    PDF document
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold">
                    Open PDF
                    <ExternalLink size={15} aria-hidden="true" />
                  </span>
                </div>
              )}
              <div className="flex min-h-16 items-center justify-between gap-3 border-t border-[#EAECF0] px-4 py-3">
                <h3 className="text-sm font-semibold leading-snug text-[#344054]">
                  {asset.title}
                </h3>
                <ExternalLink size={16} className="shrink-0 text-[#98A2B3]" aria-hidden="true" />
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
