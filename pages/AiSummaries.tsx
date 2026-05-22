import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Textarea } from "../components/ui/textarea";
import RecordStatusBadge from "../components/RecordStatusBadge";

import { useMemo, useState } from "react";

export default function AiSummaries() {
    const [query, setQuery] = useState("")
    const [filter, setFilter] = useState("all")
    const queue = [
      { id: "s1", patient: "Ava Brooks", encounter: "Medication follow-up", status: "recorded" },
      { id: "s2", patient: "Noah Patel", encounter: "Lab review", status: "transcribed" },
      { id: "s3", patient: "Emma Hayes", encounter: "Discharge planning", status: "approved" },
    ]
    const filtered = useMemo(() => {
      return queue.filter((item) => {
        const matchesFilter = filter === "all" || item.status === filter
        const matchesQuery = `${item.patient} ${item.encounter}`.toLowerCase().includes(query.toLowerCase())
        return matchesFilter && matchesQuery
      })
    }, [filter, query])
    const [summary, setSummary] = useState("Patient reports improved blood pressure trends. Continue current regimen and re-check in 2 weeks.")
    const [status, setStatus] = useState("transcribed")
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <CardTitle>Summary Generation Queue</CardTitle>
      <div className="flex w-full flex-col gap-2 md:w-auto md:flex-row">
      <Input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Search summary queue"
      className="md:w-64"
      />
      <Select value={filter} onValueChange={setFilter}>
      <SelectTrigger className="md:w-44">
      <SelectValue placeholder="Filter" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="all">All</SelectItem>
      <SelectItem value="recorded">Recorded</SelectItem>
      <SelectItem value="transcribed">Transcribed</SelectItem>
      <SelectItem value="approved">Approved</SelectItem>
      </SelectContent>
      </Select>
      </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Patient</TableHead>
      <TableHead>Encounter</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Actions</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((item) => (
      <TableRow key={item.id}>
      <TableCell>{item.patient}</TableCell>
      <TableCell>{item.encounter}</TableCell>
      <TableCell><RecordStatusBadge status={item.status} /></TableCell>
      <TableCell className="text-right">
      <div className="flex justify-end gap-2">
      <Button size="sm" variant="outline">Generate</Button>
      <Button size="sm" variant="secondary">Approve</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      </section>
  <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card>
      <CardHeader>
      <CardTitle>Clinical Summary Review</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <Textarea value={summary} onChange={(event) => setSummary(event.target.value)} rows={14} />
      <div className="flex gap-2">
      <Button onClick={() => setStatus("approved")}>Approve</Button>
      <Button variant="outline" onClick={() => setStatus("transcribed")}>Regenerate</Button>
      <Button variant="secondary">Export</Button>
      </div>
      </CardContent>
      </Card>
      <Card>
      <CardHeader>
      <CardTitle>Validation</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      <Badge variant="secondary">Current status: {status}</Badge>
      <Separator />
      <p className="text-sm text-muted-foreground">Verify medication changes, allergies, and follow-up instructions before sign-off.</p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}