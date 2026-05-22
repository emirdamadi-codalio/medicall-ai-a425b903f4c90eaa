import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Progress } from "../components/ui/progress";
import { Switch } from "../components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useState } from "react";

export default function AccessControl() {
    const [rows, setRows] = useState([
      { id: "1", user: "Dr. Kim", role: "Physician", canExport: true },
      { id: "2", user: "Ari Hall", role: "Admin", canExport: true },
      { id: "3", user: "Mina Lee", role: "Staff", canExport: false },
    ])
    const togglePermission = (id: string, checked: boolean) => {
      setRows((current) => current.map((row) => (row.id === id ? { ...row, canExport: checked } : row)))
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle>Users and Roles</CardTitle>
      <Dialog>
      <DialogTrigger asChild>
      <Button size="sm">Add role rule</Button>
      </DialogTrigger>
      <DialogContent>
      <DialogHeader>
      <DialogTitle>Role rule saved in demo mode</DialogTitle>
      </DialogHeader>
      </DialogContent>
      </Dialog>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>User</TableHead>
      <TableHead>Role</TableHead>
      <TableHead>Can export</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {rows.map((row) => (
      <TableRow key={row.id}>
      <TableCell>{row.user}</TableCell>
      <TableCell>{row.role}</TableCell>
      <TableCell>
      <Switch checked={row.canExport} onCheckedChange={(checked) => togglePermission(row.id, checked)} />
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      </section>
  <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {[
      { label: "MFA Adoption", value: 92 },
      { label: "Audit Log Coverage", value: 98 },
      { label: "Policy Compliance", value: 88 },
      ].map((item) => (
      <Card key={item.label}>
      <CardHeader>
      <CardTitle className="text-base">{item.label}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
      <Badge variant="secondary">{item.value}%</Badge>
      <Progress value={item.value} />
      </CardContent>
      </Card>
      ))}
      </section>
      </div>
    </div>
  );
}