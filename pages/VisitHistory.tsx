import React from "react";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useMemo, useState } from "react";

export default function VisitHistory() {
    const [query, setQuery] = useState("")
    const visits = [
      { id: "v1", date: "2026-05-19", patient: "Ava Brooks", provider: "Dr. Kim", status: "Completed" },
      { id: "v2", date: "2026-05-18", patient: "Noah Patel", provider: "Dr. Flores", status: "Follow-up" },
      { id: "v3", date: "2026-05-17", patient: "Emma Hayes", provider: "Dr. Singh", status: "Completed" },
    ]
    const filtered = useMemo(() => {
      const term = query.toLowerCase()
      return visits.filter((visit) => `${visit.date} ${visit.patient} ${visit.provider}`.toLowerCase().includes(term))
    }, [query])
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <CardTitle>Visit History</CardTitle>
      <Input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      className="w-full md:max-w-xs"
      placeholder="Search visits"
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
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((visit) => (
      <TableRow key={visit.id}>
      <TableCell>{visit.date}</TableCell>
      <TableCell className="font-medium">{visit.patient}</TableCell>
      <TableCell>{visit.provider}</TableCell>
      <TableCell>
      <Badge variant="secondary">{visit.status}</Badge>
      </TableCell>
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