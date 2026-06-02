import Image from "next/image";

export function ImageGallery({ images: galleryImages }: { images: string[] }) {
  return (
    <section className="py-12">
      <div className="gallery-scroll flex gap-4 overflow-x-auto px-4 pb-4 lg:px-8">
        {galleryImages.map((src, i) => (
          <div
            key={src}
            className="photo-frame relative h-64 w-80 shrink-0 overflow-hidden rounded-2xl md:h-80 md:w-96"
          >
            <Image
              src={src}
              alt={`Galeri görseli ${i + 1}`}
              fill
              className="object-cover"
              sizes="400px"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
