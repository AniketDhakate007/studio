import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { modules } from "@/lib/data";

export default function ModulesPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Disaster Education Modules
        </h1>
        <p className="text-muted-foreground mt-2 md:mt-0">
          Learn vital skills to prepare for and respond to emergencies.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {modules.map((module) => (
          <Card key={module.id} className="flex flex-col overflow-hidden">
            <Image
              src={module.image}
              alt={module.description}
              width={600}
              height={400}
              className="w-full object-cover aspect-video"
              data-ai-hint={module.title.split(' ')[0].toLowerCase()}
            />
            <CardHeader>
              <CardTitle className="font-headline">{module.title}</CardTitle>
              <CardDescription>{module.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              {/* Optional short content snippet can go here */}
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href={`/modules/${module.id}`}>Start Learning</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
