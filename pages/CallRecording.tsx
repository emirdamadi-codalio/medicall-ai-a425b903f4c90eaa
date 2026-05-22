import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/ui/dropdown-menu";
import { Progress } from "../components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Textarea } from "../components/ui/textarea";

import { Mic, MoreHorizontal, Pause, Save, Square } from "lucide-react";
import { useState } from "react";

export default function CallRecording() {
    const [mode, setMode] = useState("stopped")
    const [saved, setSaved] = useState(false)
    const [note, setNote] = useState("")
    const modeLabel = mode.charAt(0).toUpperCase() + mode.slice(1)
    const progress = mode === "recording" ? 76 : mode === "paused" ? 52 : 18
    const [library, setLibrary] = useState([
      { id: "r1", patient: "Ava Brooks", date: "May 19", duration: "07:12", status: "Recorded" },
      { id: "r2", patient: "Noah Patel", date: "May 18", duration: "10:25", status: "Transcribed" },
      { id: "r3", patient: "Emma Hayes", date: "May 17", duration: "05:44", status: "Flagged" },
    ])
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
      <CardHeader>
      <CardTitle>Record New Call</CardTitle>
      <CardDescription>Encrypted recording stored in secure vault</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="flex flex-wrap gap-2">
      <Button onClick={() => setMode("recording")}>
      <Mic className="mr-2 size-4" />
      Start
      </Button>
      <Button variant="outline" onClick={() => setMode("paused")}>
      <Pause className="mr-2 size-4" />
      Pause
      </Button>
      <Button variant="secondary" onClick={() => setMode("stopped")}>
      <Square className="mr-2 size-4" />
      Stop
      </Button>
      <Button variant="outline" onClick={() => setSaved(true)}>
      <Save className="mr-2 size-4" />
      Save
      </Button>
      </div>
      <div>
      <div className="mb-2 flex items-center justify-between">
      <Badge variant="secondary">{modeLabel}</Badge>
      <span className="text-sm text-muted-foreground">{progress}% buffered</span>
      </div>
      <Progress value={progress} />
      </div>
      <Textarea
      value={note}
      onChange={(event) => setNote(event.target.value)}
      placeholder="Live notes during the call..."
      rows={7}
      />
      </CardContent>
      </Card>
      <Card>
      <CardHeader>
      <CardTitle>Session Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
      <p><span className="text-muted-foreground">State:</span> {modeLabel}</p>
      <p><span className="text-muted-foreground">Transcript:</span> Drafting</p>
      <p><span className="text-muted-foreground">Saved:</span> {saved ? "Yes" : "No"}</p>
      </CardContent>
      </Card>
      </section>
  <section className="flex flex-col gap-4">
      <Card>
      <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle>Recent Recordings</CardTitle>
      <Button size="sm" variant="outline" onClick={() => setLibrary((current) => current.slice().reverse())}>
      Sort
      </Button>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Patient</TableHead>
      <TableHead>Date</TableHead>
      <TableHead>Duration</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Actions</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {library.map((item) => (
      <TableRow key={item.id}>
      <TableCell>{item.patient}</TableCell>
      <TableCell>{item.date}</TableCell>
      <TableCell>{item.duration}</TableCell>
      <TableCell><Badge variant="secondary">{item.status}</Badge></TableCell>
      <TableCell className="text-right">
      <DropdownMenu>
      <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="icon"><MoreHorizontal className="size-4" /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
      <DropdownMenuItem>Open</DropdownMenuItem>
      <DropdownMenuItem>Generate summary</DropdownMenuItem>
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