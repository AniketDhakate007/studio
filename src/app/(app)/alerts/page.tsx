"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { alerts } from "@/lib/data";

const allRegions = ["All", ...Array.from(new Set(alerts.map((a) => a.region)))];

export default function AlertsPage() {
  const [selectedRegion, setSelectedRegion] = useState("All");

  const filteredAlerts =
    selectedRegion === "All"
      ? alerts
      : alerts.filter((alert) => alert.region === selectedRegion);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <CardTitle className="font-headline">Region-Specific Alerts</CardTitle>
            <CardDescription>
              Stay updated with the latest disaster warnings.
            </CardDescription>
          </div>
          <div className="w-full md:w-auto">
            <Select onValueChange={setSelectedRegion} defaultValue="All">
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by region" />
              </SelectTrigger>
              <SelectContent>
                {allRegions.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Region</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead className="w-[40%]">Message</TableHead>
              <TableHead className="text-right">Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAlerts.map((alert) => (
              <TableRow key={alert.id}>
                <TableCell className="font-medium">{alert.region}</TableCell>
                <TableCell>{alert.type}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      alert.severity === "High" || alert.severity === "Critical"
                        ? "destructive"
                        : "secondary"
                    }
                  >
                    {alert.severity}
                  </Badge>
                </TableCell>
                <TableCell>{alert.message}</TableCell>
                <TableCell className="text-right">
                  {new Date(alert.timestamp).toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
