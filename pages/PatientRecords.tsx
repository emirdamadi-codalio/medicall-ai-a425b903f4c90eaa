import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/ui/dropdown-menu";
import { Input } from "../components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { MoreHorizontal, Search } from "lucide-react";
import { useMemo, useState } from "react";

export default function PatientRecords() {
    const [query, setQuery] = useState("")
    const records = [
      { id: "p1", name: "Ava Brooks", mrn: "MRN-1201", phone: "(555) 120-4488", lastContact: "Today" },
      { id: "p2", name: "Noah Patel", mrn: "MRN-1202", phone: "(555) 338-1021", lastContact: "Yesterday" },
      { id: "p3", name: "Emma Hayes", mrn: "MRN-1203", phone: "(555) 772-9012", lastContact: "2 days ago" },
    ]
    const filtered = useMemo(() => {
      const term = query.toLowerCase()
      return records.filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.mrn.toLowerCase().includes(term) ||
          item.phone.toLowerCase().includes(term)
      )
    }, [query])
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <CardTitle>Patient Records Directory</CardTitle>
      <div className="relative w-full md:max-w-sm">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Search by name, MRN, or phone"
      className="pl-9"
      />
      </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>MRN</TableHead>
      <TableHead>Phone</TableHead>
      <TableHead>Last Contact</TableHead>
      <TableHead className="text-right">Actions</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((item) => (
      <TableRow key={item.id}>
      <TableCell className="font-medium">{item.name}</TableCell>
      <TableCell>{item.mrn}</TableCell>
      <TableCell>{item.phone}</TableCell>
      <TableCell>{item.lastContact}</TableCell>
      <TableCell className="text-right">
      <DropdownMenu>
      <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="icon">
      <MoreHorizontal className="size-4" />
      </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
      <DropdownMenuItem>Open profile</DropdownMenuItem>
      <DropdownMenuItem>Start call note</DropdownMenuItem>
      </DropdownMenuContent>
      </DropdownMenu>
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