"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { emergencyContacts, EmergencyContact } from "@/lib/data";
import { Phone, Hospital, Shield, Siren, Search } from "lucide-react";

const getContactIcon = (type: EmergencyContact["type"]) => {
  switch (type) {
    case "Hospital":
      return <Hospital className="h-8 w-8 text-primary" />;
    case "Police":
      return <Shield className="h-8 w-8 text-primary" />;
    case "Fire Station":
      return <Siren className="h-8 w-8 text-primary" />;
    case "Ambulance":
      return <Phone className="h-8 w-8 text-primary" />;
    default:
      return <Phone className="h-8 w-8 text-primary" />;
  }
};

export default function EmergencyContactsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredContacts = useMemo(() => {
    if (!searchTerm) {
      return emergencyContacts;
    }
    const lowercasedFilter = searchTerm.toLowerCase();
    return emergencyContacts.filter(
      (contact) =>
        contact.name.toLowerCase().includes(lowercasedFilter) ||
        contact.type.toLowerCase().includes(lowercasedFilter) ||
        contact.region.toLowerCase().includes(lowercasedFilter)
    );
  }, [searchTerm]);

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Emergency Directory
          </h1>
          <p className="text-muted-foreground mt-2">
            Quickly find contact information for emergency services.
          </p>
        </div>
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name, type, or region..."
            className="w-full pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredContacts.map((contact) => (
          <Card key={contact.id} className="shadow-md hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-medium font-headline">
                {contact.name}
              </CardTitle>
              {getContactIcon(contact.type)}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{contact.phone}</div>
              <p className="text-xs text-muted-foreground">
                {contact.type} - {contact.region}
              </p>
            </CardContent>
          </Card>
        ))}
         {filteredContacts.length === 0 && (
          <div className="col-span-full text-center py-10">
            <p className="text-muted-foreground">No contacts found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
