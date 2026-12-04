import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, CircleAlert, Loader2, Mail, Phone, Send, type LucideIcon } from "lucide-react";
import { useId } from "react";
import { useForm } from "react-hook-form";
import type { IconType } from "react-icons";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";
import { profile } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const contactCards: { label: string; value: string; href: string; icon: LucideIcon | IconType; external: boolean }[] = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail, external: false },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: Phone, external: false },
  { label: "LinkedIn", value: "linkedin.com/in/sivasaidhanush", href: profile.linkedin, icon: FaLinkedinIn, external: true },
  { label: "GitHub", value: "github.com/dhanush1892005", href: profile.github, icon: FaGithub, external: true },
];

const fieldClass =
  "h-11 border-input bg-background/60 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:ring-2 aria-invalid:border-destructive";

export function Contact() {
  const formId = useId();
  const send = useServerFn(sendContactMessage);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const mutation = useMutation({
    mutationFn: (input: ContactInput) => send({ data: input }),
    onSuccess: (result) => {
      if (result.ok) reset();
    },
  });

  // Success shows only when the server confirms the message was saved.
  const sent = mutation.isSuccess && mutation.data.ok;
  const failure = mutation.isError
    ? "Your message couldn't be sent. Please check your connection and try again."
    : mutation.isSuccess && !mutation.data.ok
      ? mutation.data.error
      : null;

  const fields = [
    { name: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Your name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" },
    { name: "subject", label: "Subject", type: "text", autoComplete: "off", placeholder: "What is this about?" },
  ] as const;

  return (
    <Section
      id="contact"
      eyebrow="07 — Get in touch"
      title="Let's Build Something Amazing Together!"
      description="I'm always interested in connecting with developers, exploring new opportunities, collaborating on projects, and learning about innovative technologies. Feel free to reach out!"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {contactCards.map((card, i) => (
            <li key={card.label}>
              <Reveal delay={i * 0.07}>
                <a
                  href={card.href}
                  {...(card.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="glass-card group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 p-5 hover:-translate-y-0.5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary-glow transition-transform duration-300 group-hover:scale-110">
                    <card.icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                      {card.label}
                    </span>
                    <span className="mt-1 block break-words font-medium text-foreground">
                      {card.value}
                    </span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <form
            noValidate
            onSubmit={handleSubmit((values) => mutation.mutate(values))}
            className="glass-card space-y-5 p-6 sm:p-8"
            aria-label="Contact form"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => {
                const id = `${formId}-${field.name}`;
                const error = errors[field.name]?.message;
                return (
                  <div key={field.name} className={field.name === "subject" ? "sm:col-span-2" : undefined}>
                    <Label htmlFor={id} className="mb-2 block text-foreground/90">
                      {field.label}
                    </Label>
                    <Input
                      id={id}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? `${id}-error` : undefined}
                      className={fieldClass}
                      {...register(field.name)}
                    />
                    {error ? (
                      <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
                        {error}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div>
              <Label htmlFor={`${formId}-message`} className="mb-2 block text-foreground/90">
                Message
              </Label>
              <Textarea
                id={`${formId}-message`}
                rows={6}
                placeholder="Tell me a little about what you have in mind…"
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? `${formId}-message-error` : undefined}
                className={`${fieldClass} h-auto min-h-36 resize-y py-3`}
                {...register("message")}
              />
              {errors.message ? (
                <p id={`${formId}-message-error`} className="mt-1.5 text-sm text-destructive">
                  {errors.message.message}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              variant="hero"
              size="xl"
              className="w-full sm:w-auto"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? <Loader2 className="animate-spin" /> : <Send />}
              {mutation.isPending ? "Sending…" : "Send Message"}
            </Button>

            {sent ? (
              <p
                role="status"
                className="flex items-start gap-3 rounded-lg border border-primary-glow/40 bg-primary-glow/10 p-4 text-sm text-foreground"
              >
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary-glow" />
                Thank you! Your message has been sent. I'll get back to you soon.
              </p>
            ) : null}
            {failure ? (
              <p
                role="alert"
                className="flex items-start gap-3 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-foreground"
              >
                <CircleAlert className="mt-0.5 size-5 shrink-0 text-destructive" />
                {failure}
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
