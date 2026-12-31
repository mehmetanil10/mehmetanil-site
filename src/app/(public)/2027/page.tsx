import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { startsAt, endsAt } from "@/lib/new-year";
import HomePage from "../page";

export const dynamic = "force-dynamic";

const title = "Mutlu Yıllar! ✨ | Mehmet Anıl";
const description = "2027 için sana küçük bir kart hazırladım. Yeni yılın kutlu olsun!";
const site = "https://mehmetanil-site.vercel.app";
const image = `${site}/images/mutlu-yillar-2027.jpg`;

export function generateMetadata(): Metadata {
  const now = Date.now();
  if (now < startsAt || now >= endsAt) redirect("/");

  return {
    title: { absolute: title },
    description,
    robots: { index: false },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: "Mehmet Anıl",
      url: `${site}/2027`,
      title,
      description,
      images: [{
        url: image,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "İstanbul Boğazı üzerinde altın havai fişekler ve 2027 yazısı",
      }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default HomePage;
