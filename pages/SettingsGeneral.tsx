import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Switch } from "../components/ui/switch";

import { useState } from "react";

export default function SettingsGeneral() {
    const [area, setArea] = useState("clinic-info")
    const [autoRegen, setAutoRegen] = useState(true)
    const save = () => {
      window.alert(`Saved settings for ${area}.`)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader>
      <CardTitle>General Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2">
      <Label>Configuration Area</Label>
      <Select value={area} onValueChange={setArea}>
      <SelectTrigger>
      <SelectValue placeholder="Select area" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="clinic-info">Clinic Info</SelectItem>
      <SelectItem value="notifications">Notifications</SelectItem>
      <SelectItem value="ehr-defaults">EHR Integration Defaults</SelectItem>
      <SelectItem value="retention">Data Retention</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-border p-3">
      <p className="text-sm">Allow automatic summary regeneration</p>
      <Switch checked={autoRegen} onCheckedChange={setAutoRegen} />
      </div>
      <Button onClick={save}>Save general settings</Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}