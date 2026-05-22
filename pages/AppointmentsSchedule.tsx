import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";

import { useState } from "react";

export default function AppointmentsSchedule() {
    const [form, setForm] = useState({ patient: "", date: "", type: "", time: "", notes: "" })
    const onSubmit = () => {
      window.alert(`Demo appointment created for ${form.patient || "patient"}.`)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Schedule Appointment</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="space-y-2">
      <Label htmlFor="patient">Patient</Label>
      <Input id="patient" value={form.patient} onChange={(event) => setForm({ ...form, patient: event.target.value })} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="date">Date</Label>
      <Input id="date" type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
      </div>
      <div className="space-y-2">
      <Label>Type</Label>
      <Select value={form.type} onValueChange={(value) => setForm({ ...form, type: value })}>
      <SelectTrigger>
      <SelectValue placeholder="Select type" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="follow-up">Follow-up</SelectItem>
      <SelectItem value="consult">Consult</SelectItem>
      <SelectItem value="care-plan">Care plan</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <div className="space-y-2">
      <Label htmlFor="time">Time</Label>
      <Input id="time" type="time" value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} />
      </div>
      </div>
      <div className="space-y-2">
      <Label htmlFor="notes">Notes</Label>
      <Textarea id="notes" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
      </div>
      <Button onClick={onSubmit}>Save appointment</Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}