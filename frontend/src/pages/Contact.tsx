import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import {
  ArrowRight,
  BriefcaseBusiness,
  GitBranch,
  Mail,
  MapPin,
} from "lucide-react";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import { useAuth } from "../lib/hook/useAuth";
import { ContactDTO, type ContactFormType } from "../lib/types/ContactType";
import apiConfig from "../lib/sevices/apiConfig";
import { NavLink } from "react-router";
import { useSEO, generatePageTitle } from "../lib/utils/seo";

const inputClass =
  "h-14 w-full rounded-xl border border-[#d8e0eb] bg-[#f5f7fb] px-4 text-base text-[#1d2433] outline-none focus:border-[#1f6feb] focus:ring-2 focus:ring-[#1f6feb]/20";

export default function Contact() {
  const { isAvailable } = useAuth();
  const statusColor = isAvailable === false ? "bg-red-500" : "bg-[#2fc28c]";

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormType>({
    resolver: zodResolver(ContactDTO),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (data: ContactFormType) => {
    try {
      await apiConfig.post("/message", data);
      toast.success("Message sent successfully", {
        description: "I'll get back to you as soon as possible",
      });
      reset();
    } catch {
      toast.error("Failed to send message", {
        description: "Please try again later",
      });
    }
  };

  useSEO({
    title: generatePageTitle("Contact"),
    description: "Get in touch for project inquiries, collaborations, or just to say hello. I'm available for freelance projects and open to discussing full-time opportunities.",
  });

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#1d2433]">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-12 md:px-6 lg:py-16">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold tracking-[-0.06em] text-[#1d2433] md:text-[5rem]">
            Get in Touch
          </h1>

          <p className="mx-auto mt-6 max-w-4xl text-center text-xl leading-relaxed text-[#5d6d7d] md:text-[1.9rem] md:leading-normal">
            I&apos;m currently exploring new opportunities. Whether you have a
            question or just want to say hi, I&apos;ll try my best to get back to
            you!
          </p>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_0.9fr]">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-3xl border border-[#dfeaf6] bg-[#f8fbff] p-5 shadow-[0_10px_25px_rgba(15,23,42,0.03)] md:p-6"
            noValidate
          >
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-[1.05rem] font-medium text-[#4a5568]">
                  Name
                </label>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      className={inputClass}
                      autoComplete="name"
                    />
                  )}
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-red-500" role="alert">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-[1.05rem] font-medium text-[#4a5568]">
                  Email
                </label>
                <Controller
                  name="email"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className={inputClass}
                      autoComplete="email"
                    />
                  )}
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-red-500" role="alert">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="mb-2 block text-[1.05rem] font-medium text-[#4a5568]">
                Subject
              </label>
              <Controller
                name="subject"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    id="subject"
                    type="text"
                    placeholder="Project Inquiry"
                    className={inputClass}
                  />
                )}
              />
              {errors.subject && (
                <p className="mt-1 text-xs font-medium text-red-500" role="alert">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-2 block text-[1.05rem] font-medium text-[#4a5568]">
                Message
              </label>
              <Controller
                name="message"
                control={control}
                render={({ field }) => (
                  <textarea
                    {...field}
                    id="message"
                    placeholder="How can I help you?"
                    rows={5}
                    className="w-full rounded-xl border border-[#d8e0eb] bg-[#f5f7fb] px-4 py-3 text-base text-[#1d2433] outline-none focus:border-[#1f6feb] focus:ring-2 focus:ring-[#1f6feb]/20"
                  />
                )}
              />
              {errors.message && (
                <p className="mt-1 text-xs font-medium text-red-500" role="alert">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#1f6feb] px-5 py-4 text-lg font-semibold text-white shadow-[0_12px_24px_rgba(31,111,235,0.25)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            >
              Send Message
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </form>

          <aside className="space-y-5" aria-label="Contact information">
            <div className="rounded-3xl border border-[#dfeaf6] bg-[#f8fbff] p-5 shadow-[0_10px_25px_rgba(15,23,42,0.03)]">
              <div className="flex items-center gap-3">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${statusColor} ${
                    isAvailable === false ? "" : "animate-pulse"
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[0.7rem] font-semibold tracking-[0.18em] text-[#2a5fb6] uppercase">
                  {isAvailable === false
                    ? "Not Available for Freelance"
                    : "Available for Freelance"}
                </span>
              </div>
            </div>

            <div className="rounded-3xl border border-[#dfeaf6] bg-[#f8fbff] p-5 shadow-[0_10px_25px_rgba(15,23,42,0.03)]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eff4fb] text-[#5d6d7d]" aria-hidden="true">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[1.1rem] font-medium text-[#4a5568]">
                    Email
                  </p>
                  <a href="mailto:parash12.pa@gmail.com" className="mt-1 text-[1.1rem] font-semibold text-[#1d2433] hover:text-[#1f6feb] transition-colors">
                    parash12.pa@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#dfeaf6] bg-[#f8fbff] p-5 shadow-[0_10px_25px_rgba(15,23,42,0.03)]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eff4fb] text-[#5d6d7d]" aria-hidden="true">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[1.1rem] font-medium text-[#4a5568]">
                    Location
                  </p>
                  <p className="mt-1 text-[1.1rem] font-semibold text-[#1d2433]">
                    Kathmandu, Nepal
                  </p>
                  <p className="mt-1 text-base text-[#67778d]">
                    Remote worldwide
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#dfeaf6] bg-[#f8fbff] p-5 shadow-[0_10px_25px_rgba(15,23,42,0.03)]">
              <h3 className="mb-4 text-[1.1rem] font-semibold text-[#1d2433]">
                Socials
              </h3>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Prat-Ek"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#dfeaf6] bg-white text-[#475569] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]"
                >
                  <GitBranch className="h-5 w-5" />
                </a>
                <a
                  href="https://linkedin.com/in/prat-ek"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#dfeaf6] bg-white text-[#475569] transition-colors hover:border-[#cfe0ff] hover:text-[#1f6feb]"
                >
                  <BriefcaseBusiness className="h-5 w-5" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
