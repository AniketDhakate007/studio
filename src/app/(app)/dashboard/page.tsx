import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  Orbit,
  ShieldAlert,
  Flame,
  Earth,
  CloudDrizzle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { modules, alerts, drills } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Dashboard() {
  const readinessScore = 75;
  const welcomeImage = PlaceHolderImages.find(
    (img) => img.id === "dashboard-welcome"
  );

  const getDrillIcon = (type: string) => {
    switch (type) {
      case "earthquake":
        return <Earth className="h-6 w-6 text-primary" />;
      case "fire":
        return <Flame className="h-6 w-6 text-primary" />;
      case "flood":
        return <CloudDrizzle className="h-6 w-6 text-primary" />;
      default:
        return <Orbit className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 md:gap-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card className="sm:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle className="font-headline">Welcome, Student!</CardTitle>
              <CardDescription className="max-w-lg text-balance leading-relaxed">
                Your journey to becoming a disaster-resilient citizen starts
                here. Explore modules, take drills, and stay informed.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild>
                <Link href="/modules">Explore Modules</Link>
              </Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Readiness Score</CardDescription>
              <CardTitle className="text-4xl font-headline">
                {readinessScore}%
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={readinessScore} aria-label={`${readinessScore}% readiness`} />
            </CardContent>
            <CardFooter>
              <CardDescription>
                Complete more modules and drills to improve your score.
              </CardDescription>
            </CardFooter>
          </Card>
          <Card className="relative overflow-hidden">
             {welcomeImage && (
                <Image
                    src={welcomeImage.imageUrl}
                    alt={welcomeImage.description}
                    fill
                    className="object-cover opacity-20"
                    data-ai-hint={welcomeImage.imageHint}
                />
             )}
          </Card>
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2 grid auto-rows-max gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <BookOpen className="h-5 w-5" /> Continue Learning
                </CardTitle>
              </CardHeader>
              <CardContent className="px-2">
                <Carousel
                  opts={{
                    align: "start",
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {modules.map((module) => (
                      <CarouselItem
                        key={module.id}
                        className="md:basis-1/2 lg:basis-1/2"
                      >
                        <div className="p-1">
                          <Card className="h-full">
                            <Image
                              src={module.image}
                              alt={module.description}
                              width={600}
                              height={400}
                              className="w-full object-cover rounded-t-lg aspect-video"
                            />
                            <CardHeader>
                              <CardTitle className="text-lg font-headline">{module.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {module.description}
                              </p>
                            </CardContent>
                             <CardFooter>
                                <Button asChild variant="default" size="sm">
                                  <Link href={`/modules/${module.id}`}>Start Module</Link>
                                </Button>
                             </CardFooter>
                          </Card>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Orbit className="h-5 w-5" /> Start a Drill
                    </CardTitle>
                    <CardDescription>Practice makes perfect. Participate in a virtual drill to test your knowledge in a simulated environment.</CardDescription>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-3 gap-4">
                    {drills.map((drill) => (
                        <Link href={`/drills/${drill.type}`} key={drill.id}>
                            <Card className="hover:bg-muted/50 transition-colors h-full flex flex-col justify-center items-center p-4">
                                {getDrillIcon(drill.type)}
                                <p className="mt-2 text-sm font-medium text-center">{drill.title}</p>
                            </Card>
                        </Link>
                    ))}
                </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-row items-center">
              <div className="grid gap-2">
                <CardTitle className="font-headline flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5" /> Recent Alerts
                </CardTitle>
                <CardDescription>
                  Real-time disaster alerts for your region.
                </CardDescription>
              </div>
              <Button asChild size="sm" className="ml-auto gap-1">
                <Link href="/alerts">
                  View All
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Region</TableHead>
                    <TableHead>Severity</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {alerts.slice(0, 5).map((alert) => (
                    <TableRow key={alert.id}>
                      <TableCell>
                        <div className="font-medium">{alert.region}</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                          {alert.type}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            alert.severity === "High" ||
                            alert.severity === "Critical"
                              ? "destructive"
                              : "secondary"
                          }
                        >
                          {alert.severity}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
