"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { contactSchema } from "@/lib/validations/schemas";
import type { z } from "zod";

type ContactFormValues = z.infer<typeof contactSchema>;

interface ContactFormProps {
  email: string;
}

export function ContactForm({ email }: ContactFormProps) {
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "submitting" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      projectType: "Full-Stack Web App",
      website: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitState({ status: "submitting" });
    const recipient = email || "jayantpatildev@gmail.com";
    const mailtoBody = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Project Type: ${data.projectType}`,
      "",
      data.message,
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoUrl = `mailto:${encodeURIComponent(
      recipient
    )}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(
      mailtoBody
    )}`;

    window.location.assign(mailtoUrl);
    setSubmitState({
      status: "success",
      message: `Your email client has been opened with your inquiry details. You can also reach me directly at ${recipient}.`,
    });
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="p-6 sm:p-10 space-y-6"
    >
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium uppercase tracking-wider text-[#BABABA] mb-2"
          >
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your name"
            {...register("name")}
            className="w-full border border-white/15 bg-[#1B0D08] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6D29] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-[#FF6D29]">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium uppercase tracking-wider text-[#BABABA] mb-2"
          >
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@company.com"
            {...register("email")}
            className="w-full border border-white/15 bg-[#1B0D08] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6D29] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#FF6D29]">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-type"
          className="block text-xs font-medium uppercase tracking-wider text-[#BABABA] mb-2"
        >
          Project Type
        </label>
        <select
          id="contact-type"
          {...register("projectType")}
          className="w-full border border-white/15 bg-[#1B0D08] px-4 py-3 text-sm text-white focus:border-[#FF6D29] focus:outline-none"
        >
          <option value="Full-Stack Web App">Full-Stack Web App</option>
          <option value="Frontend / UI Engineering">Frontend / UI Engineering</option>
          <option value="Backend & API Architecture">Backend &amp; API Architecture</option>
          <option value="E-Commerce Platform">E-Commerce Platform</option>
          <option value="Full-Time / Contract Role">Full-Time / Contract Role</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-medium uppercase tracking-wider text-[#BABABA] mb-2"
        >
          Subject *
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Project inquiry or role opportunity"
          {...register("subject")}
          className="w-full border border-white/15 bg-[#1B0D08] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6D29] focus:outline-none"
        />
        {errors.subject && (
          <p className="mt-1.5 text-xs text-[#FF6D29]">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium uppercase tracking-wider text-[#BABABA] mb-2"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell me about your project, timeline, or opportunity..."
          {...register("message")}
          className="w-full border border-white/15 bg-[#1B0D08] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF6D29] focus:outline-none resize-y"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#FF6D29]">{errors.message.message}</p>
        )}
      </div>

      {submitState.status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 border border-emerald-500/40 bg-emerald-950/40 p-4 text-sm text-emerald-200"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          <span>{submitState.message}</span>
        </div>
      )}

      {submitState.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-[#FF6D29]/50 bg-[#421C0C]/60 p-4 text-sm text-white"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-[#FF6D29]" />
          <span>{submitState.message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitState.status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#FF6D29] px-8 py-3.5 text-sm font-semibold text-[#161316] transition-all hover:bg-white disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>
          {submitState.status === "submitting" ? "Opening Email..." : "Send Message"}
        </span>
      </button>
    </form>
  );
}
