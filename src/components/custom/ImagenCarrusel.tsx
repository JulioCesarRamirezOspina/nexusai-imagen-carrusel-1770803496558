'use client';

import * as React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';

export interface ImagenCarruselProps {
  images?: {
    src: string;
    alt: string;
  }[];
  className?: string;
}

const DEFAULT_IMAGES = [
  { src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80', alt: 'Vista de montaña y lago' },
  { src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80', alt: 'Bosque en la niebla' },
  { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80', alt: 'Bosque soleado' },
  { src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80', alt: 'Lago sereno al atardecer' }
];

export function ImagenCarrusel({ images = DEFAULT_IMAGES, className = '' }: ImagenCarruselProps) {
  return (
    <div className={`w-full max-w-2xl mx-auto px-4 ${className}`}>
      <Carousel 
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card className="overflow-hidden border-none shadow-xl rounded-2xl bg-muted">
                  <CardContent className="flex aspect-video items-center justify-center p-0 relative group">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white text-sm font-medium">{image.alt}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden md:block">
          <CarouselPrevious className="-left-12 hover:bg-primary hover:text-primary-foreground transition-colors" />
          <CarouselNext className="-right-12 hover:bg-primary hover:text-primary-foreground transition-colors" />
        </div>
        <div className="flex justify-center gap-2 mt-4 md:hidden">
           <CarouselPrevious className="static translate-y-0" />
           <CarouselNext className="static translate-y-0" />
        </div>
      </Carousel>
    </div>
  );
}

export default ImagenCarrusel;