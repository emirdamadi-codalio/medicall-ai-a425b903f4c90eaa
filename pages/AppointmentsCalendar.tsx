import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Calendar } from "../components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";

import { CalendarDays } from "lucide-react";
import { useState } from "react";

export default function AppointmentsCalendar() {
    const [date, setDate] = useState<Date | undefined>(new Date())
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <Card className="xl:col-span-2">
      <CardHeader>
      <CardTitle>Appointments Calendar</CardTitle>
      </CardHeader>
      <CardContent>
      <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border" />
      </CardContent>
      </Card>
      <Card>
      <CardHeader>
      <CardTitle>Selected Day</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      <Popover>
      <PopoverTrigger asChild>
      <Button variant="outline" className="w-full justify-start">
      <CalendarDays className="mr-2 size-4" />
      View schedule details
      </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="bg-popover text-popover-foreground">
      <p className="text-sm text-muted-foreground">No conflicts detected for this day.</p>
      </PopoverContent>
      </Popover>
      <div className="rounded-lg border border-border p-3">
      <p className="font-medium">Noah Patel</p>
      <p className="text-sm text-muted-foreground">Consult • 11:30 AM</p>
      <Badge className="mt-2" variant="secondary">Confirmed</Badge>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}