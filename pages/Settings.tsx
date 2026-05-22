import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";

import { Link } from "react-router-dom";

export default function Settings() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="flex flex-col gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Settings</CardTitle>
      <CardDescription>Configure account and clinic-wide preferences.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="flex items-center justify-between rounded-lg border border-border p-3">
      <div>
      <p className="font-medium">Account</p>
      <p className="text-sm text-muted-foreground">Profile, notifications, and security</p>
      </div>
      <Button asChild variant="outline" size="sm"><Link to="/settings/account">Open</Link></Button>
      </div>
      <Separator />
      <div className="flex items-center justify-between rounded-lg border border-border p-3">
      <div>
      <p className="font-medium">General</p>
      <p className="text-sm text-muted-foreground">Clinic defaults and integrations</p>
      </div>
      <Button asChild variant="outline" size="sm"><Link to="/settings/general">Open</Link></Button>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}