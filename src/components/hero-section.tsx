
"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import Autoplay from 'embla-carousel-autoplay'
import { useRef } from "react";
import { Button } from "./ui/button";

const adImages = PlaceHolderImages.filter(img => img.id.startsWith("ad-"));

export function HeroSection() {
  const autoplayRef = useRef(Autoplay({ delay: 5000, stopOnInteraction: true }));
  
  return (
    <section className="w-full">
      <Carousel
        className="w-full"
        opts={{
          loop: true,
        }}
        plugins={[autoplayRef.current]}
        onMouseEnter={autoplayRef.current.stop}
        onMouseLeave={autoplayRef.current.reset}
      >
        <CarouselContent>
          {adImages.map((ad, index) => (
            <CarouselItem key={index}>
              <div className="aspect-w-16 aspect-h-6 relative">
                <Image
                  src={ad.imageUrl}
                  alt={ad.description}
                  fill
                  data-ai-hint={ad.imageHint}
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col items-center justify-end text-center p-8 md:p-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-white font-headline drop-shadow-lg">
                        {ad.description}
                    </h2>
                    <p className="text-lg text-white/90 mt-2 mb-6 max-w-2xl drop-shadow-md">
                        Discover the latest trends and top brands.
                    </p>
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">Shop Now</Button>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 hidden sm:flex" />
        <CarouselNext className="right-4 hidden sm:flex" />
      </Carousel>
    </section>
  );
}
