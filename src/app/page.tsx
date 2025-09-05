"use client";

import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Page() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-xl p-6 space-y-6">
        {/* Header with Theme Toggle */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">shadcn + Tailwind demo</h1>
          <ThemeToggle />
        </div>

        {/* Card with tasks */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Tasks</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Input and Add Button */}
            <div className="flex gap-2">
              <Input
                placeholder="Add a task…"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && task.trim()) {
                    setTasks((t) => [...t, task.trim()]);
                    setTask("");
                  }
                }}
              />
              <Button
                onClick={() => {
                  if (task.trim()) {
                    setTasks((t) => [...t, task.trim()]);
                    setTask("");
                  }
                }}
              >
                Add
              </Button>
            </div>

            {/* Task list */}
            <ul className="list-disc pl-5 space-y-1">
              {tasks.length === 0 ? (
                <li className="list-none text-muted-foreground">No tasks yet. Add one!</li>
              ) : (
                tasks.map((t, i) => <li key={i}>{t}</li>)
              )}
            </ul>
          </CardContent>

          <CardFooter className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Built with shadcn/ui</span>

            {/* Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">About</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>What is this?</DialogTitle>
                  <DialogDescription>
                    A tiny Next.js page styled with Tailwind and shadcn/ui components.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </CardFooter>
        </Card>

        {/* Another standalone button just to test */}
        <div className="flex justify-center">
          <Button variant="secondary">I am another component</Button>
        </div>
      </div>
    </main>
  );
}
