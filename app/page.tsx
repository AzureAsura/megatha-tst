import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import ScrollParagraph from "@/components/ScrollParagraph";
import Hero from "@/components/Hero";
import CreatorsMarquee from "@/components/CreatorsMarquee";
import FeatureGrid from "@/components/FeatureGrid";
import OurServices from "@/components/OurServices";
import PortfolioSection from "@/components/PortofolioSection";
import TechStack from "@/components/TechStack";
import HowWeWorks from "@/components/HowWeWorks";
import BizSection from "@/components/BizSection";

const consumerFeatures = [
  {
    videoSrc: "https://static.vecteezy.com/system/resources/previews/051/067/412/large_2x/hand-drawn-illustration-of-wasting-time-vector.jpg",
    title: "Slow Developers",
    description: "Communication black holes, delayed milestones, and endless excuses that stall your go-to-market plan.",
  },
  {
    videoSrc: "https://media.istockphoto.com/id/1334088026/id/vektor/garis-doodle-terisolasi-pada-latar-belakang-putih.jpg?s=612x612&w=0&k=20&c=XLwobUqy-ixo6tFobauZ8s5tQe80to8yg9NfHDC8IKk=",
    title: "Messy Code & Tech Debt",
    description:
      "Quick-and-dirty builds that crash under traffic, forcing you to pay twice to rewrite the same codebase.",
  },
  {
    videoSrc: "https://assets.raconteur.net/uploads/2021/06/BT2_p08.jpg",
    title: "Wasted Product Budget",
    description:
      "Paying for features your users don't need because your engineering team builds without scoping business outcomes.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <CreatorsMarquee />
      <ScrollParagraph />
      <FeatureGrid items={consumerFeatures} />
      <OurServices />
      <TechStack/>
      <HowWeWorks/>
      <PortfolioSection />
      <BizSection/>
      <Footer/>

    </>
  );
}
