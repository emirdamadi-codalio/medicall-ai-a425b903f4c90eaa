import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import RecordStatusBadge from "../components/RecordStatusBadge";

import { useMemo, useState } from "react";

export default function PatientsCallLogs() {
    const [tab, setTab] = useState("All Calls")
    const rows = [
      { id: "1", patient: "Ava Brooks", topic: "Medication refill", status: "recorded", bucket: "Needs Summary" },
      { id: "2", patient: "Noah Patel", topic: "Care plan update", status: "approved", bucket: "Shared with Care Team" },
    ]
    const filtered = useMemo(() => {
      if (tab === "All Calls") {
        return rows
      }
      return rows.filter((row) => row.bucket === tab)
    }, [tab])
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Patients Call Logs</CardTitle>
      </CardHeader>
      <CardContent>
      <Tabs value={tab} onValueChange={setTab}>
      <TabsList className="mb-4">
      <TabsTrigger value="All Calls">All Calls</TabsTrigger>
      <TabsTrigger value="Needs Summary">Needs Summary</TabsTrigger>
      <TabsTrigger value="Shared with Care Team">Shared with Care Team</TabsTrigger>
      </TabsList>
      <TabsContent value={tab}>
      <div className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Patient</TableHead>
      <TableHead>Topic</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Action</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((row) => (
      <TableRow key={row.id}>
      <TableCell>{row.patient}</TableCell>
      <TableCell>{row.topic}</TableCell>
      <TableCell><RecordStatusBadge status={row.status} /></TableCell>
      <TableCell className="text-right"><Button size="sm" variant="outline">Open</Button></TableCell>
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