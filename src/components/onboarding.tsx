
"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Bird, ClipboardList, BarChart3, LayoutDashboard, Users } from "lucide-react";

const onboardingSteps = [
  {
    icon: Bird,
    title: "Welcome to PoultryPal!",
    description: "Your all-in-one solution for modern poultry farm management. Let's take a quick tour of the features.",
    imageHint: "happy chicken"
  },
  {
    icon: LayoutDashboard,
    title: "The Dashboard",
    description: "This is your main hub. Get an at-a-glance overview of your active flock's key metrics, including health status, feed consumption, and an AI-powered advisory to catch potential issues early.",
    imageHint: "dashboard chart"
  },
  {
    icon: Users,
    title: "Flock Management",
    description: "Create new flocks, view your active and archived batches, and see high-level details for each. Only one flock can be active at a time to ensure focused data tracking.",
    imageHint: "group chickens"
  },
  {
    icon: ClipboardList,
    title: "Activity Logs",
    description: "Record daily data for your active flock. Log feed and water consumption, mortality numbers, and any equipment issues. Consistent logging is key to accurate insights!",
    imageHint: "person writing checklist"
  },
  {
    icon: BarChart3,
    title: "Reports & Trends",
    description: "Dive deeper into your data. Analyze long-term trends for mortality, feed, and water consumption. Get AI-generated performance summaries to understand your flock's progress over time.",
    imageHint: "financial report graph"
  },
];

type OnboardingDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function OnboardingDialog({ open, onOpenChange }: OnboardingDialogProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const handleFinish = () => {
    try {
        localStorage.setItem("onboardingComplete", "true");
    } catch (e) {
        console.error("Failed to access localStorage", e);
    }
    onOpenChange(false);
  };
  
  const handleClose = () => {
    try {
        if (!localStorage.getItem("onboardingComplete")) {
            localStorage.setItem("onboardingComplete", "true");
        }
    } catch (e) {
        console.error("Failed to access localStorage", e);
    }
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md p-0 max-h-[90vh] overflow-y-auto">
        <Carousel setApi={setApi} className="w-full">
          <CarouselContent>
            {onboardingSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <CarouselItem key={index}>
                  <div className="flex flex-col">
                    <div className="p-6">
                        <DialogHeader className="flex flex-row items-center gap-4">
                            <div className="bg-primary/10 text-primary p-3 rounded-lg">
                                <Icon className="w-6 h-6" />
                            </div>
                            <DialogTitle className="text-2xl font-bold font-headline">{step.title}</DialogTitle>
                        </DialogHeader>
                        <DialogDescription className="mt-4 text-base">
                            {step.description}
                        </DialogDescription>
                    </div>
                     <div className="bg-muted aspect-video w-full overflow-hidden">
                       <Image
                          src={`https://picsum.photos/seed/${step.imageHint.replace(/ /g, '-')}/400/225`}
                          alt={step.title}
                          width={400}
                          height={225}
                          className="w-full h-full object-cover"
                          data-ai-hint={step.imageHint}
                        />
                     </div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <div className="sticky bottom-0 bg-background/80 backdrop-blur-sm p-6 mt-auto">
            <div className="flex items-center justify-between">
                <div className="flex gap-2">
                    {onboardingSteps.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => api?.scrollTo(i)}
                        className={`h-2 w-2 rounded-full transition-colors ${
                        i === current ? "bg-primary" : "bg-muted-foreground/50"
                        }`}
                        aria-label={`Go to slide ${i + 1}`}
                    />
                    ))}
                </div>
                <div className="flex items-center gap-2">
                    {current > 0 && <CarouselPrevious className="static translate-y-0" />}
                    {current < onboardingSteps.length - 1 ? (
                        <CarouselNext className="static translate-y-0" />
                    ) : (
                        <Button onClick={handleFinish}>Finish</Button>
                    )}
                </div>
            </div>
          </div>
        </Carousel>
      </DialogContent>
    </Dialog>
  );
}
