import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useMemo, useState } from "react";

export default function PatientsVisitHistory() {
    const [query, setQuery] = useState("")
    const visits = [
      { id: "1", date: "May 19", patient: "Ava Brooks", provider: "Dr. Kim", status: "Completed" },
      { id: "2", date: "May 18", patient: "Noah Patel", provider: "Dr. Flores", status: "Follow-up" },
    ]
    const filtered = useMemo(() => {
      const term = query.toLowerCase()
      return visits.filter((item) => `${item.patient} ${item.provider}`.toLowerCase().includes(term))
    }, [query])
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <CardTitle>Patients Visit History</CardTitle>
      <Input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Filter by patient or provider"
      className="w-full md:max-w-xs"
      />
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Date</TableHead>
      <TableHead>Patient</TableHead>
      <TableHead>Provider</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Action</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((item) => (
      <TableRow key={item.id}>
      <TableCell>{item.date}</TableCell>
      <TableCell>{item.patient}</TableCell>
      <TableCell>{item.provider}</TableCell>
      <TableCell><Badge variant="secondary">{item.status}</Badge></TableCell>
      <TableCell className="text-right"><Button size="sm" variant="outline">Open</Button></TableCell>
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