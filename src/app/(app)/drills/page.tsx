import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { drills } from "@/lib/data";
import { Earth, Flame, CloudDrizzle, Orbit } from "lucide-react";

const getDrillIcon = (type: string) => {
  switch (type) {
    case "earthquake":
      return <Earth className="h-10 w-10 text-primary" />;
    case "fire":
      return <Flame className="h-10 w-10 text-primary" />;
    case "flood":
      return <CloudDrizzle className="h-10 w-10 text-primary" />;
    default:
      return <Orbit className="h-10 w-10 text-primary" />;
  }
};

export default function DrillsPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Virtual Drills
        </h1>
        <p className="text-muted-foreground mt-2 md:mt-0">
          Put your knowledge to the test with these guided simulations.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {drills.map((drill) => (
          <Card
            key={drill.id}
            className="flex flex-col text-center items-center justify-between p-6 hover:shadow-lg transition-shadow"
          >
            <CardHeader>
              {getDrillIcon(drill.type)}
              <CardTitle className="font-headline mt-4">{drill.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{drill.description}</CardDescription>
            </CardContent>
            <div className="w-full mt-4">
              <Button asChild className="w-full">
                <Link href={`/drills/${drill.type}`}>Start Drill</Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
