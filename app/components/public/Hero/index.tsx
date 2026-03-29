import { SiteContent } from "@/app/types/site";

interface HeroProps {
    data: Pick<SiteContent, "name" | "heroHeadline" | "heroSubtext" | "heroImage">;
}

export default function Hero({ data }: HeroProps) {
    return (
        <section id="hero" className="bg-[#04030f] text-[#f4c95d] min-h-[85vh] flex items-center">
            <div className="max-w-6xl mx-auto px-6 py-20 w-full grid md:grid-cols-2 gap-12 items-center">

                {/* Left: text content */}
                <div className="flex flex-col gap-6">

                    <div className="flex gap-2 flex-wrap">
                        <span className="text-xs bg-[#dd7230] text-[#04030f] px-3 py-1 rounded-full">
                            Since 1998
                        </span>
                        <span className="text-xs border border-[#854d27] text-[#e7e393] px-3 py-1 rounded-full">
                            Ghaziabad, NCR
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold leading-tight whitespace-pre-line">
                        {data.heroHeadline}
                    </h1>

                    <p className="text-[#e7e393] text-base md:text-lg leading-relaxed max-w-md">
                        {data.heroSubtext}
                    </p>

                    <div className="flex gap-4 flex-wrap mt-2">
                        <a
                            href="#menu"
                            className="text-sm bg-[#dd7230] text-[#04030f] px-6 py-3 rounded-full font-medium hover:bg-[#f4c95d] transition-colors"
                        >
                            View menu
                        </a>
                        <a
                            href="#contact"
                            className="text-sm border border-[#e7e393] text-[#f4c95d] px-6 py-3 rounded-full hover:bg-[#854d27] transition-colors"
                        >
                            Contact us
                        </a>
                    </div>

                </div>

                {/* Right: hero image */}
                <div className="hidden md:block">
                    <img
                        src={data.heroImage}
                        alt={`${data.name} restaurant`}
                        className="w-full h-115 object-cover rounded-2xl"
                    />
                </div>

            </div>
        </section>
    );
}