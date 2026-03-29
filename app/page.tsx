export const dynamic = "force-dynamic";

import Navbar from "@/app/components/public/Navbar/index";
import Hero from "@/app/components/public/Hero/index";
import Menu from "@/app/components/public/Menu/index";
import Gallery from "@/app/components/public/Gallery/index";
import About from "@/app/components/public/About/index";
import Contact from "@/app/components/public/Contact/index";
import { SiteContent } from "@/app/types/site";

async function getSiteContent(): Promise<SiteContent> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/content`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch content: ${res.status}`);
    }

    const data: SiteContent = await res.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      console.error("getSiteContent error:", error.message);
    }
    throw new Error("Could not load site content. Please try again later.");
  }
}

export default async function Home() {
  const data: SiteContent = await getSiteContent();

  return (
    <main>
      <Navbar data={data} />
      <Hero data={data} />
      <Menu data={data} />
      <Gallery data={data} />
      <About data={data} />
      <Contact data={data} />
    </main>
  );
}