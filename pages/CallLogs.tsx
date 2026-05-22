import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import RecordStatusBadge from "../components/RecordStatusBadge";

import { useMemo, useState } from "react";

export default function CallLogs() {
    const [activeTab, setActiveTab] = useState("All")
    const [query, setQuery] = useState("")
    const logs = [
      { id: "c1", patient: "Ava Brooks", reason: "Medication refill", duration: "07:12", status: "Recorded" },
      { id: "c2", patient: "Noah Patel", reason: "Symptom check", duration: "10:25", status: "Transcribed" },
      { id: "c3", patient: "Emma Hayes", reason: "Post-op concern", duration: "05:44", status: "Flagged" },
    ]
    const filtered = useMemo(() => {
      return logs.filter((log) => {
        const matchesTab = activeTab === "All" || log.status === activeTab
        const blob = `${log.patient} ${log.reason}`.toLowerCase()
        return matchesTab && blob.includes(query.toLowerCase())
      })
    }, [activeTab, query])
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <CardTitle>Call Logs</CardTitle>
      <Input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      className="w-full md:max-w-xs"
      placeholder="Search by patient or reason"
      />
      </CardHeader>
      <CardContent>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList className="mb-4">
      <TabsTrigger value="All">All</TabsTrigger>
      <TabsTrigger value="Recorded">Recorded</TabsTrigger>
      <TabsTrigger value="Transcribed">Transcribed</TabsTrigger>
      <TabsTrigger value="Flagged">Flagged</TabsTrigger>
      </TabsList>
      <TabsContent value={activeTab}>
      <div className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Patient</TableHead>
      <TableHead>Reason</TableHead>
      <TableHead>Duration</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Action</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((item) => (
      <TableRow key={item.id}>
      <TableCell className="font-medium">{item.patient}</TableCell>
      <TableCell>{item.reason}</TableCell>
      <TableCell>{item.duration}</TableCell>
      <TableCell>
      <RecordStatusBadge status={item.status.toLowerCase()} />
      </TableCell>
      <TableCell className="text-right">
      <Button size="sm" variant="outline">
      Open
      </Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </TabsContent>
      </Tabs>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}