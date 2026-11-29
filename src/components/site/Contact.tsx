import { useState } from "react";
import { z } from "zod";
import { Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Reveal } from "./Reveal";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  company: z.string().trim().max(120).optional(),
  email: z.string().trim().email("Enter a valid email").max(255),
  projectType: z.string().min(1, "Select a project type"),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const projectTypes = [
  "Hospital Management Software",
  "Dynamic QR Sound Box",
  "Envelope",
  "Game Development",
  "Outsourcing / Dedicated Team",
  "Other",
];

export function Contact() {
  const [projectType, setProjectType] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const parsed = schema.safeParse({
      name: data.get("name"),
      company: data.get("company"),
      email: data.get("email"),
      projectType,
      message: data.get("message"),
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check your project details.");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      form.reset();
      setProjectType("");
      toast.success("Thank you — our team will reach out shortly.");
    }, 700);
  };

  return (
    <section id="contact" className="border-t border-border">
      <div className="container-x py-24 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">Contact</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Let's build something durable.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Tell us about your organization and what you're looking to engineer. We'll respond
                with a tailored path forward.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 space-y-4">
                <a
                  href="mailto:support@aayutech.dev"
                  className="flex items-center gap-3 text-sm text-foreground"
                >
                  <Mail className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
                  support@aayutech.dev
                </a>
                <a
                  href="tel:+9779846204804"
                  className="flex items-center gap-3 text-sm text-foreground"
                >
                  <Phone className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
                  +977 9846204804
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={onSubmit}
                className="rounded-xl border border-border bg-card p-8 lg:p-10"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" placeholder="Your name" maxLength={100} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" name="company" placeholder="Organization" maxLength={120} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      maxLength={255}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="projectType">Project Type</Label>
                    <Select value={projectType} onValueChange={setProjectType}>
                      <SelectTrigger id="projectType">
                        <SelectValue placeholder="Select a type" />
                      </SelectTrigger>
                      <SelectContent>
                        {projectTypes.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="mt-6 space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project"
                    rows={5}
                    maxLength={1000}
                  />
                </div>
                <Button type="submit" size="lg" className="mt-8 rounded-md" disabled={submitting}>
                  {submitting ? "Sending…" : "Submit"}
                </Button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
