import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

export default function PatientProfile() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
      <CardHeader>
      <CardTitle>Profile Snapshot</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="flex items-center gap-3">
      <Avatar className="size-12">
      <AvatarFallback>AB</AvatarFallback>
      </Avatar>
      <div>
      <p className="text-lg font-semibold">Ava Brooks</p>
      <p className="text-sm text-muted-foreground">MRN-1201 • DOB: 1984-11-07</p>
      </div>
      <Badge className="ml-auto" variant="secondary">
      Active
      </Badge>
      </div>
      <Separator />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <p className="text-sm"><span className="text-muted-foreground">Primary Provider:</span> Dr. Kim</p>
      <p className="text-sm"><span className="text-muted-foreground">Phone:</span> (555) 120-4488</p>
      <p className="text-sm"><span className="text-muted-foreground">Conditions:</span> Hypertension</p>
      <p className="text-sm"><span className="text-muted-foreground">Last Visit:</span> May 18, 2026</p>
      </div>
      </CardContent>
      </Card>
      <Card>
      <CardHeader>
      <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
      <Button className="w-full">Start recording</Button>
      <Button className="w-full" variant="outline">Generate summary</Button>
      <Button className="w-full" variant="secondary">Message care team</Button>
      </CardContent>
      </Card>
      </section>
  <section className="flex flex-col gap-4">
      <Card>
      <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle>Recent Activity</CardTitle>
      <Button variant="outline" size="sm">View all calls</Button>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Date</TableHead>
      <TableHead>Type</TableHead>
      <TableHead>Summary</TableHead>
      <TableHead>Status</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {[
      { id: "1", date: "May 19", type: "Follow-up", summary: "Medication adherence reviewed", status: "Approved" },
      { id: "2", date: "May 17", type: "Care plan", summary: "Dietary adjustments advised", status: "Transcribed" },
      ].map((item) => (
      <TableRow key={item.id}>
      <TableCell>{item.date}</TableCell>
      <TableCell>{item.type}</TableCell>
      <TableCell>{item.summary}</TableCell>
      <TableCell>{item.status}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}