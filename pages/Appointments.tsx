import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Calendar } from "../components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

import { useState } from "react";

export default function Appointments() {
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
      <CardHeader>
      <CardTitle>Appointment Overview</CardTitle>
      </CardHeader>
      <CardContent>
      <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} className="rounded-md border" />
      </CardContent>
      </Card>
      <Card>
      <CardHeader>
      <CardTitle>Today</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      {[
      { time: "09:00", name: "Ava Brooks", type: "Follow-up" },
      { time: "11:30", name: "Noah Patel", type: "Consult" },
      { time: "14:15", name: "Emma Hayes", type: "Check-in" },
      ].map((item) => (
      <div key={item.time} className="rounded-lg border border-border p-3">
      <div className="flex items-center justify-between">
      <p className="font-medium">{item.name}</p>
      <Badge variant="secondary">{item.time}</Badge>
      </div>
      <p className="text-sm text-muted-foreground">{item.type}</p>
      </div>
      ))}
      <Button className="w-full">Schedule new</Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}