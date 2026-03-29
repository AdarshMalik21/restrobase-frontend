import { SiteContent } from "@/app/types/site";

interface GalleryProps {
    data: Pick<SiteContent, "gallery">;
}

export default function Gallery({ data }: GalleryProps) {
    const images: string[] = data.gallery.slice(0, 5);

    if (images.length === 0) {
        return null;
    }

    return (
        <section id="gallery" className="py-20 bg-[#e7e393]">
            <div className="max-w-6xl mx-auto px-6">

                <h2 className="text-3xl font-bold text-[#04030f] mb-10">
                    Gallery
                </h2>

                <div
                    className="grid gap-3"
                    style={{
                        gridTemplateColumns: "2fr 1fr 1fr",
                        gridTemplateRows: "220px 220px",
                    }}
                >
                    {images[0] && (
                        <img
                            src={images[0]}
                            alt="Restaurant gallery image 1"
                            className="col-span-1 row-span-2 w-full h-full object-cover rounded-2xl"
                        />
                    )}
                    {images.slice(1).map((url, index) => (
                        <img
                            key={index}
                            src={url}
                            alt={`Restaurant gallery image ${index + 2}`}
                            className="w-full h-full object-cover rounded-xl"
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}