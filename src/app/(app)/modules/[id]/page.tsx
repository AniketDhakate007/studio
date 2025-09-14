import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { modules } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export default function ModuleDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const module = modules.find((m) => m.id === params.id);

  if (!module) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <article>
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline mb-4">
          {module.title}
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          {module.description}
        </p>

        <Card className="overflow-hidden mb-8 shadow-lg">
          <Image
            src={module.image}
            alt={module.description}
            width={1200}
            height={600}
            className="w-full object-cover aspect-video"
          />
        </Card>

        <div className="prose prose-lg dark:prose-invert max-w-none text-foreground/90">
            <p>{module.content}</p>
        </div>

      </article>

      <div className="mt-12 text-center">
        <Button asChild size="lg">
          <Link href={`/modules/${module.id}/quiz`}>
            Test Your Knowledge <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
