import { SiteContent } from "@/app/types/site";

interface AboutProps {
    data: Pick<
        SiteContent,
        "aboutText" | "aboutImage" | "statYears" | "statDishes" | "statRating"
    >;
}

interface Stat {
    value: string;
    label: string;
}

export default function About({ data }: AboutProps) {
    const stats: Stat[] = [
        { value: data.statYears, label: "Years open" },
        { value: data.statDishes, label: "Dishes" },
        { value: data.statRating, label: "Avg rating" },
    ];

    return (
        <section id="about" className="py-20">
            <div className="max-w-6xl mx-auto px-6">

                <div className="grid md:grid-cols-2 gap-14 items-center">

                    {/* Left: image */}
                    <img
                        src={data.aboutImage}
                        alt="About our restaurant"
                        className="w-full h-115 object-cover rounded-2xl"
                    />

                    {/* Right: content */}
                    <div className="flex flex-col gap-6">

                        <h2 className="text-3xl font-bold text-[#04030f]">
                            Our story
                        </h2>

                        <p className="text-[#854d27] leading-relaxed">
                            {data.aboutText}
                        </p>

                        <div className="flex gap-10 pt-6 border-t border-[#e7e393]">
                            {stats.map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-2xl font-bold text-[#dd7230]">
                                        {stat.value}
                                    </p>
                                    <p className="text-xs text-[#854d27] mt-1">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}