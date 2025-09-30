import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Hero from "@/components/common/Hero";
import FilterSection from "@/components/common/FilterSection";
import PropertyCard from "@/components/cards/PropertyCard";
import RenderCard from "@/components/cards/RenderCard";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
     <div>
       <Hero/>
       <FilterSection/>
       <RenderCard/>
     </div>
  );
}
