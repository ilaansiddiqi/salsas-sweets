import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import AboutTeaser from "@/components/sections/AboutTeaser";
import Testimonials from "@/components/sections/Testimonials";
import PopUpSchedule from "@/components/sections/PopUpSchedule";
import InstagramFeed from "@/components/sections/InstagramFeed";
import Newsletter from "@/components/sections/Newsletter";
import SectionDivider from "@/components/ui/SectionDivider";
import JsonLd from "@/components/seo/JsonLd";
import {
  SITE_NAME,
  SITE_DESCRIPTION,
  SITE_URL,
  SITE_EMAIL,
  SITE_PHONE,
  SITE_LOCATION,
  SITE_INSTAGRAM,
} from "@/lib/constants";

const bakeryJsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  telephone: SITE_PHONE,
  email: SITE_EMAIL,
  image: `${SITE_URL}/images/brand/logo.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Austin",
    addressRegion: "TX",
    addressCountry: "US",
  },
  areaServed: {
    "@type": "City",
    name: SITE_LOCATION,
  },
  sameAs: [`https://instagram.com/${SITE_INSTAGRAM}`],
  priceRange: "$$",
  servesCuisine: ["Bangladeshi fusion", "Texan fusion", "Artisan bakery"],
  founder: {
    "@type": "Person",
    name: "Salsabeel Maryam Khan",
    jobTitle: "The Pastry Prime Minister",
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={bakeryJsonLd} />
      <Hero />
      <TrustBar />
      <SectionDivider />
      <FeaturedProducts />
      <SectionDivider />
      <AboutTeaser />
      <SectionDivider />
      <Testimonials />
      <SectionDivider />
      <PopUpSchedule />
      <SectionDivider />
      <InstagramFeed />
      <Newsletter />
    </>
  );
}
