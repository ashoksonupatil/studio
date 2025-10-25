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
  const autoplayRef = useRef(Autoplay({ delay: 5000 }));
  
  return (
    <section className="mb-12 space-y-4">
      <Carousel
        className="w-full"
        opts={{
          loop: true,
        }}
        plugins={[autoplayRef.current]}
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

// Embla carousel autoplay plugin

type AutoplayOptionsType = {
  delay?: number
  jump?: boolean
  playOnInit?: boolean
  stopOnInteraction?: boolean
  stopOnMouseEnter?: boolean
  stopOnLastSnap?: boolean
  rootNode?: ((emblaRoot: HTMLElement) => HTMLElement | null) | null
}

export function Autoplay(
  options: AutoplayOptionsType = {}
): EmblaPluginType {
  const {
    delay = 4000,
    jump = false,
    playOnInit = true,
    stopOnInteraction = true,
    stopOnMouseEnter = false,
    stopOnLastSnap = false,
    rootNode = null
  } = options

  const state = useRef({
    timer: 0,
    played: false,
    playing: false,
    ticking: false
  })
  const self = {
    name: 'autoplay',
    init,
    destroy,
    play,
    stop,
    reset,
    isPlaying
  }

  function init(
    emblaApi: EmblaCarouselType,
    eventHandler: {
      on: (evt: string, cb: () => void) => void
      off: (evt: string, cb: () => void) => void
    }
  ): void {
    const { interaction, slideHandler } = emblaApi.internalEngine()
    const { options: emblaOptions } = emblaApi.internalEngine()
    const emblaRoot = emblaApi.rootNode()

    const root = (rootNode && rootNode(emblaRoot)) || emblaRoot
    let interactionEvents = ['pointerdown', 'keydown']
    let mouseEnterEvents = ['mouseenter']
    let mouseLeaveEvents = ['mouseleave']
    let lastSnapIndex = emblaApi.scrollSnapList().length - 1

    const playConditionally = (): void => {
      if (playOnInit) play()
    }

    const onLastSnap = (): void => {
      if (state.current.playing) stop()
    }

    const onSelect = (): void => {
      if (stopOnLastSnap && emblaApi.selectedScrollSnap() === lastSnapIndex) {
        onLastSnap()
      }
    }

    const onInteraction = (): void => {
      if (state.current.playing) stop()
    }

    const onMouseEnter = (): void => {
      if (state.current.playing) stop()
    }

    const onMouseLeave = (): void => {
      if (!state.current.played) return
      play(jump)
    }

    function play(jumpOverride?: boolean): void {
      stop()
      state.current.playing = true
      state.current.timer = window.setTimeout(next, delay)
    }

    function stop(): void {
      if (!state.current.playing) return
      state.current.playing = false
      clearTimeout(state.current.timer)
      state.current.timer = 0
    }

    function reset(): void {
      if (!state.current.played) return
      stop()
      play()
    }

    function destroy(): void {
      stop()
      state.current.played = false
      interactionEvents.forEach((evt) => root.removeEventListener(evt, onInteraction))
      if (stopOnMouseEnter) {
        mouseEnterEvents.forEach((evt) => root.removeEventListener(evt, onMouseEnter))
        mouseLeaveEvents.forEach((evt) => root.removeEventListener(evt, onMouseLeave))
      }
    }

    function isPlaying(): boolean {
      return state.current.playing
    }

    function next(): void {
      const { index } = emblaApi.internalEngine()
      const lastIndex = emblaApi.scrollSnapList().length - 1
      const nextIndex = index.get() === lastIndex ? 0 : index.get() + 1
      const canScroll = emblaOptions.loop || nextIndex !== 0

      if (stopOnLastSnap && nextIndex === 0) {
        onLastSnap()
        return
      }
      if (canScroll) emblaApi.scrollTo(nextIndex, jump)
    }

    eventHandler.on('init', playConditionally)
    eventHandler.on('select', onSelect)

    if (stopOnInteraction) {
      interactionEvents.forEach((evt) => root.addEventListener(evt, onInteraction))
    }
    if (stopOnMouseEnter) {
      mouseEnterEvents.forEach((evt) => root.addEventListener(evt, onMouseEnter))
      mouseLeaveEvents.forEach((evt) => root.addEventListener(evt, onMouseLeave))
    }

    state.current.played = true
  }

  return self
}
