"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-card p-8 text-center">
        <h3 className="font-serif text-xl font-bold text-foreground">
          Cam on ban!
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Chung toi da nhan duoc tin nhan cua ban va se phan hoi som nhat co the.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-border bg-card p-6"
    >
      <div className="space-y-2">
        <Label htmlFor="name">Ho va ten</Label>
        <Input id="name" name="name" placeholder="Nguyen Van A" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="email@example.com"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Noi dung</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Noi dung tin nhan cua ban..."
          rows={5}
          required
        />
      </div>

      <Button type="submit" className="w-full">
        Gui tin nhan
      </Button>
    </form>
  )
}
