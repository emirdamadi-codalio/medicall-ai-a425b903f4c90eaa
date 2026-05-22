import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useMemo, useState } from "react";

export default function Patients() {
    const [query, setQuery] = useState("")
    const [status, setStatus] = useState("all")
    const patients = [
      { id: "1", name: "Ava Brooks", status: "Active", risk: "Low" },
      { id: "2", name: "Noah Patel", status: "Monitoring", risk: "Medium" },
      { id: "3", name: "Emma Hayes", status: "Discharged", risk: "Low" },
    ]
    const filtered = useMemo(() => {
      return patients.filter((patient) => {
        const matchesStatus = status === "all" || patient.status === status
        const matchesQuery = patient.name.toLowerCase().includes(query.toLowerCase())
        return matchesStatus && matchesQuery
      })
    }, [query, status])
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <CardTitle>Patient Registry</CardTitle>
      <div className="flex w-full flex-col gap-2 md:w-auto md:flex-row">
      <Input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Find patient..."
      className="md:w-64"
      />
      <Select value={status} onValueChange={setStatus}>
      <SelectTrigger className="md:w-44">
      <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="all">All statuses</SelectItem>
      <SelectItem value="Active">Active</SelectItem>
      <SelectItem value="Monitoring">Monitoring</SelectItem>
      <SelectItem value="Discharged">Discharged</SelectItem>
      </SelectContent>
      </Select>
      </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Risk Score</TableHead>
      <TableHead className="text-right">Action</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((patient) => (
      <TableRow key={patient.id}>
      <TableCell className="font-medium">{patient.name}</TableCell>
      <TableCell>{patient.status}</TableCell>
      <TableCell>{patient.risk}</TableCell>
      <TableCell className="text-right">
      <Button size="sm" variant="outline">Open chart</Button>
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