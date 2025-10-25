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
import { Card, CardContent } from "./ui/card";
import {
  type EmblaCarouselType,
  type EmblaPluginType,
} from 'embla-carousel-react'
import { useCallback, useEffect, useRef } from 'react'
import Autoplay from 'embla-carousel-autoplay'

const adImages = PlaceHolderImages.filter(img => img.id.startsWith("ad-"));
const deals = [
  "FREE SHIPPING ON ORDERS OVER $50",
  "UP TO 30% OFF ON GAMING LAPTOPS",
  "NEW ARRIVALS: HYPERSPEED RAM",
  "BUILD YOUR CUSTOM PC TODAY",
  "LIMITED TIME OFFER: 20% OFF ACCESSORIES",
];

function Marquee({
  children,
  className,
  reverse = false,
  duration = "60s",
}: {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  duration?: string;
}) {
  return (
    <div
      className={cn(
        "flex overflow-hidden [--duration:40s] [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]",
        className
      )}
      style={{ "--duration": duration } as React.CSSProperties}
    >
      <div
        className={cn("flex w-max animate-marquee items-center", {
          "[animation-direction:reverse]": reverse,
        })}
      >
        {children}
        {children}
      </div>
    </div>
  );
}

export function AnimatedAds() {
  const autoplayRef = useRef(Autoplay({ delay: 5000, stopOnInteraction: false }));
  
  return (
    <section className="mb-12 space-y-4">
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
              <Card className="overflow-hidden border-2 border-primary/20 shadow-lg shadow-primary/10">
                <CardContent className="p-0">
                  <div className="aspect-w-16 aspect-h-5 relative">
                    <Image
                      src={ad.imageUrl}
                      alt={ad.description}
                      fill
                      data-ai-hint={ad.imageHint}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <h2 className="text-4xl md:text-6xl font-bold text-white font-headline text-center p-4">
                            {ad.description}
                        </h2>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>

      <div className="bg-accent text-accent-foreground py-2 font-bold font-headline rounded-lg">
        <Marquee>
          {deals.map((deal, index) => (
            <span key={index} className="mx-8">
              {deal}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
