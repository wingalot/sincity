import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function FeaturedCarousel() {
  const featuredItems = [
    {
      id: "game-1",
      title: "Cybernetic Horizon",
      category: "Sci-Fi RPG",
    },
    {
      id: "event-1",
      title: "Esports Championship",
      category: "Live Tournament",
    },
    {
      id: "game-2",
      title: "Whispering Woods",
      category: "Fantasy Adventure",
    },
    {
      id: "game-3",
      title: "Nitro Pulse",
      category: "Arcade Racing",
    },
     {
      id: "game-1",
      title: "Cybernetic Horizon II",
      category: "Sci-Fi RPG",
    },
  ];

  return (
    <section id="games" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            Featured Games & Events
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Check out the latest and greatest on our platform. There's always
            something new to play and watch.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent>
            {featuredItems.map((item, index) => {
              const imageData = PlaceHolderImages.find(
                (img) => img.id === item.id
              );
              return (
                <CarouselItem
                  key={index}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-1">
                    <Card className="overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 group hover:shadow-lg hover:shadow-primary/20">
                      <CardContent className="flex flex-col aspect-[3/4] items-start justify-end p-0 relative">
                        {imageData && (
                          <Image
                            src={imageData.imageUrl}
                            alt={imageData.description}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            data-ai-hint={imageData.imageHint}
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                        <div className="relative z-10 p-6 text-white">
                          <p className="text-sm font-medium text-primary">
                            {item.category}
                          </p>
                          <h3 className="text-2xl font-bold font-headline mt-1">
                            {item.title}
                          </h3>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
