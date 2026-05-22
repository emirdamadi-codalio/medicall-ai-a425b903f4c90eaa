import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { ScrollArea } from "../components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { ArrowRight, PlayCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Landing() {
    const [activeTab, setActiveTab] = useState("Needs Summary")
    const [rows, setRows] = useState([
      { id: "1", patient: "Ava Brooks", type: "Medication follow-up", status: "Needs Summary" },
      { id: "2", patient: "Noah Patel", type: "Lab review", status: "Ready to Review" },
      { id: "3", patient: "Emma Hayes", type: "Discharge call", status: "Completed" },
      { id: "4", patient: "Liam Carter", type: "Care coordination", status: "Needs Summary" },
    ])
    const updates = [
      { id: "u1", patient: "Noah Patel", note: "Medication list reconciled after call." },
      { id: "u2", patient: "Ava Brooks", note: "Added allergy note from family update." },
      { id: "u3", patient: "Mia Wong", note: "Follow-up call scheduled for tomorrow." },
      { id: "u4", patient: "Ethan Cole", note: "Insurance authorization flagged for review." },
      { id: "u5", patient: "Olivia Reed", note: "Updated preferred pharmacy location." },
    ]
    const filteredRows = rows.filter((row) => row.status === activeTab)
    const markComplete = (id: string) => {
      setRows((current) => current.map((row) => (row.id === id ? { ...row, status: "Completed" } : row)))
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card className="border-border bg-gradient-to-r from-primary/15 via-accent/10 to-background">
      <CardHeader className="space-y-3">
      <Badge className="w-fit" variant="secondary">
      Clinical Command Center
      </Badge>
      <CardTitle className="text-2xl md:text-3xl">AI-assisted call documentation for faster care</CardTitle>
      <CardDescription className="max-w-3xl text-base">
      Record calls, generate clinical summaries, and update patient records securely from one workspace.
      </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
      <Button asChild>
      <Link to="/call-recording">
      <PlayCircle className="mr-2 size-4" />
      Start Recording
      </Link>
      </Button>
      <Button variant="outline" asChild>
      <Link to="/patients">
      View Patients
      <ArrowRight className="ml-2 size-4" />
      </Link>
      </Button>
      </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {[
      { label: "Calls Today", value: "24" },
      { label: "Summaries Generated", value: "21" },
      { label: "Pending Sign-off", value: "3" },
      { label: "Avg. Summary Time", value: "38s" },
      ].map((item) => (
      <Card key={item.label} className="shadow-sm">
      <CardContent className="pt-6">
      <p className="text-sm text-muted-foreground">{item.label}</p>
      <p className="mt-2 text-2xl font-semibold text-foreground">{item.value}</p>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <Card className="xl:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle>Priority Queue</CardTitle>
      <Button variant="outline" size="sm" onClick={() => setRows((current) => current.slice().reverse())}>
      Reorder
      </Button>
      </CardHeader>
      <CardContent>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList className="mb-4">
      <TabsTrigger value="Needs Summary">Needs Summary</TabsTrigger>
      <TabsTrigger value="Ready to Review">Ready to Review</TabsTrigger>
      <TabsTrigger value="Completed">Completed</TabsTrigger>
      </TabsList>
      <TabsContent value={activeTab}>
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Patient</TableHead>
      <TableHead>Call Type</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Action</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filteredRows.map((row) => (
      <TableRow key={row.id}>
      <TableCell className="font-medium">{row.patient}</TableCell>
      <TableCell>{row.type}</TableCell>
      <TableCell>
      <Badge variant="secondary">{row.status}</Badge>
      </TableCell>
      <TableCell className="text-right">
      <Button size="sm" variant="outline" onClick={() => markComplete(row.id)}>
      Mark done
      </Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </TabsContent>
      </Tabs>
      </CardContent>
      </Card>

      <Card>
      <CardHeader>
      <CardTitle>Recent Patient Updates</CardTitle>
      </CardHeader>
      <CardContent>
      <ScrollArea className="h-72 pr-4">
      <div className="space-y-3">
      {updates.map((update) => (
      <div key={update.id} className="rounded-lg border border-border bg-card p-3">
      <p className="text-sm font-medium text-foreground">{update.patient}</p>
      <p className="text-xs text-muted-foreground">{update.note}</p>
      </div>
      ))}
      </div>
      </ScrollArea>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}