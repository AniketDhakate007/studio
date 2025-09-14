import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { drills } from "@/lib/data";
import { CheckCircle } from "lucide-react";

export default function DrillDetailsPage({
  params,
}: {
  params: { type: "earthquake" | "fire" | "flood" };
}) {
  const drill = drills.find((d) => d.type === params.type);

  if (!drill) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline mb-4 text-center">
        {drill.title}
      </h1>
      <p className="text-xl text-muted-foreground mb-8 text-center">
        {drill.description}
      </p>

      <Card className="overflow-hidden mb-8 shadow-lg">
        <Image
          src={drill.image}
          alt={drill.description}
          width={1200}
          height={600}
          className="w-full object-cover aspect-[2/1]"
        />
      </Card>
      
      <h2 className="text-2xl font-bold font-headline mb-4">Follow these steps:</h2>
      <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
        {drill.steps.map((step, index) => (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger className="text-lg font-semibold hover:no-underline">
              Step {index + 1}: {step.title}
            </AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">
              {step.description}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-12 text-center">
        <Button asChild size="lg" variant="default">
          <Link href="/drills">
            <CheckCircle className="mr-2 h-5 w-5" />
            Mark as Completed
          </Link>
        </Button>
      </div>
    </div>
  );
}
