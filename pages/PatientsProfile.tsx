import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useState } from "react";

export default function PatientsProfile() {
    const [tab, setTab] = useState("Demographics")
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Patient Detail</CardTitle>
      <CardDescription>Unified profile view for outreach and care coordination.</CardDescription>
      </CardHeader>
      <CardContent>
      <Tabs value={tab} onValueChange={setTab}>
      <TabsList className="mb-4">
      <TabsTrigger value="Demographics">Demographics</TabsTrigger>
      <TabsTrigger value="Conditions">Conditions</TabsTrigger>
      <TabsTrigger value="Care Team">Care Team</TabsTrigger>
      <TabsTrigger value="Notes">Notes</TabsTrigger>
      </TabsList>
      <TabsContent value="Demographics" className="space-y-2 text-sm">
      <p><span className="text-muted-foreground">Name:</span> Ava Brooks</p>
      <p><span className="text-muted-foreground">Language:</span> English</p>
      <p><span className="text-muted-foreground">Insurance:</span> Aetna PPO</p>
      </TabsContent>
      <TabsContent value="Conditions" className="space-y-2">
      <Badge variant="secondary">Hypertension</Badge>
      <Badge variant="secondary">Type 2 Diabetes</Badge>
      </TabsContent>
      <TabsContent value="Care Team" className="space-y-2 text-sm">
      <p>Primary: Dr. Kim</p>
      <p>Nurse Coordinator: Leslie Tran</p>
      </TabsContent>
      <TabsContent value="Notes" className="space-y-2">
      <p className="text-sm text-muted-foreground">Patient prefers afternoon calls and SMS reminders.</p>
      </TabsContent>
      </Tabs>
      <div className="mt-4 flex gap-2">
      <Button size="sm">Add note</Button>
      <Button size="sm" variant="outline">Share with team</Button>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}