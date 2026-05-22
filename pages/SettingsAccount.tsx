import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";

import { useState } from "react";

export default function SettingsAccount() {
    const [name, setName] = useState("MediCall Admin")
    const [email, setEmail] = useState("admin@medicall.ai")
    const [alerts, setAlerts] = useState(true)
    const save = () => {
      window.alert("Account settings saved in demo mode.")
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Account Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="flex items-center gap-3">
      <Avatar className="size-12"><AvatarFallback>MA</AvatarFallback></Avatar>
      <Button variant="outline" size="sm">Change avatar</Button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="space-y-2">
      <Label htmlFor="name">Full name</Label>
      <Input id="name" value={name} onChange={(event) => setName(event.target.value)} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </div>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-border p-3">
      <p className="text-sm">Enable email alerts for flagged summaries</p>
      <Switch checked={alerts} onCheckedChange={setAlerts} />
      </div>
      <Button onClick={save}>Save changes</Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}